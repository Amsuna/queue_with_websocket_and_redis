const redis = require('redis');

const RESERVATIONS_KEY = 'reservations';
const NEXT_NUMBER_KEY = 'reservations:next_number';

const redisConfig = process.env.REDIS_URL
  ? { url: process.env.REDIS_URL }
  : {
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT) || 6379,
    };

if (process.env.REDIS_PASSWORD) {
  redisConfig.password = process.env.REDIS_PASSWORD;
}

const redisClient = redis.createClient({
  ...redisConfig,
  retry_strategy(options) {
    if (options.total_retry_time > 1000 * 60 * 60) {
      return new Error('Redis retry time exhausted');
    }
    return Math.min(options.attempt * 200, 3000);
  },
});

let isConnected = false;

redisClient.on('ready', () => {
  isConnected = true;
  console.log(`Redis connected (${redisConfig.url || `${redisConfig.host}:${redisConfig.port}`})`);
});

redisClient.on('end', () => {
  isConnected = false;
});

redisClient.on('error', (err) => {
  isConnected = false;
  console.error('Redis error:', err.message);
});

exports.isConnected = () => isConnected;

exports.getClient = () => redisClient;

/**
 * Safely parse a JSON string stored in Redis.
 */
function safeParse(value) {
  if (!value) return null;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch (err) {
    return null;
  }
}

/**
 * Normalize either the legacy nested payload:
 *   { response: { data: { arrange_number, reservation_data } } }
 * or a flat payload:
 *   { arrange_number, reservation_data } / { arrange_number, name, ... }
 */
function extractReservationEntry(payload) {
  if (!payload || typeof payload !== 'object') return null;

  const entry =
    payload.response && payload.response.data ? payload.response.data : payload;

  const arrangeNumber =
    entry.arrange_number !== undefined && entry.arrange_number !== null
      ? String(entry.arrange_number)
      : null;

  let reservationData = entry.reservation_data;
  if (!reservationData && entry.name) {
    reservationData = {
      name: String(entry.name).trim(),
      phone: entry.phone ? String(entry.phone).trim() : '',
      reason: entry.reason ? String(entry.reason).trim() : '',
      status: entry.status || 'waiting',
      priority: entry.priority || 'normal',
      created_at: entry.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  } else if (typeof reservationData === 'string') {
    reservationData = safeParse(reservationData);
  }

  if (!arrangeNumber || !reservationData || typeof reservationData !== 'object') {
    return null;
  }

  return {
    arrange_number: arrangeNumber,
    reservation_data: reservationData,
  };
}

/**
 * Fetch the raw Redis hash map (legacy format).
 */
exports.getData = function getData(callback) {
  redisClient.hgetall(RESERVATIONS_KEY, (err, object) => {
    if (err) {
      return callback(err, null);
    }
    return callback(null, object || {});
  });
};

/**
 * Fetch the queue as a sorted array of reservation objects plus summary stats.
 */
exports.getQueue = function getQueue(callback) {
  exports.getData((err, rawMap) => {
    if (err) return callback(err, null);

    const items = Object.entries(rawMap || {})
      .map(([key, rawValue]) => {
        const parsed = safeParse(rawValue) || {};
        return {
          arrange_number: Number(key),
          ticket: String(key),
          name: parsed.name || `Patient #${key}`,
          phone: parsed.phone || '',
          reason: parsed.reason || '',
          status: parsed.status || 'waiting',
          priority: parsed.priority || 'normal',
          position:
            typeof parsed.position === 'number'
              ? parsed.position
              : Number(key),
          created_at: parsed.created_at || null,
          updated_at: parsed.updated_at || null,
          raw: parsed,
        };
      })
      .sort((a, b) => {
        if (a.position !== b.position) return a.position - b.position;
        return a.arrange_number - b.arrange_number;
      });

    const stats = {
      total: items.length,
      waiting: items.filter((i) => i.status === 'waiting').length,
      confirmed: items.filter((i) => i.status === 'confirmed').length,
      in_room: items.filter((i) => i.status === 'in_room').length,
      completed: items.filter((i) => i.status === 'completed').length,
    };

    const current = items.find((i) => i.status === 'in_room') || null;
    const nextUp =
      items.find((i) => i.status === 'confirmed') ||
      items.find((i) => i.status === 'waiting') ||
      null;

    return callback(null, {
      items,
      stats,
      current,
      nextUp,
      raw: rawMap || {},
    });
  });
};

/**
 * Allocate the next sequential ticket number atomically using Redis INCR.
 */
exports.nextTicketNumber = function nextTicketNumber(callback) {
  redisClient.incr(NEXT_NUMBER_KEY, (err, num) => {
    if (err) return callback(err, null);
    return callback(null, num);
  });
};

/**
 * Create a new reservation using an auto-incremented arrange_number if omitted.
 */
exports.addReservation = function addReservation(data, callback) {
  const existing = extractReservationEntry(data);
  if (existing) {
    const record = {
      ...existing.reservation_data,
      status: existing.reservation_data.status || 'waiting',
      priority: existing.reservation_data.priority || 'normal',
      position:
        typeof existing.reservation_data.position === 'number'
          ? existing.reservation_data.position
          : Number(existing.arrange_number),
      created_at: existing.reservation_data.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return redisClient.hset(
      RESERVATIONS_KEY,
      existing.arrange_number,
      JSON.stringify(record),
      (err) => callback(err, { arrange_number: existing.arrange_number, ...record })
    );
  }

  const name = data && data.name ? String(data.name).trim() : '';
  if (!name) {
    return callback(new Error('Patient name is required.'));
  }

  exports.getQueue((qErr, queue) => {
    if (qErr) return callback(qErr);

    const maxPos = queue.items.reduce(
      (max, item) => Math.max(max, Number(item.position) || 0),
      0
    );

    exports.nextTicketNumber((numErr, num) => {
      if (numErr) return callback(numErr);

      const record = {
        name,
        phone: data.phone ? String(data.phone).trim() : '',
        reason: data.reason ? String(data.reason).trim() : '',
        status: data.status === 'confirmed' ? 'confirmed' : 'waiting',
        priority: data.priority === 'urgent' ? 'urgent' : 'normal',
        position: data.priority === 'urgent' ? 0 : maxPos + 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const finish = () =>
        redisClient.hset(
          RESERVATIONS_KEY,
          String(num),
          JSON.stringify(record),
          (err) => callback(err, { arrange_number: num, ...record })
        );

      if (record.priority === 'urgent' && queue.items.length > 0) {
        // Shift active waiting/confirmed items down so urgent patient moves right behind any in-room patient.
        const multi = redisClient.multi();
        const inRoom = queue.items.filter((i) => i.status === 'in_room');
        const others = queue.items.filter((i) => i.status !== 'in_room');
        let pos = 1;
        inRoom.forEach((item) => {
          multi.hset(
            RESERVATIONS_KEY,
            String(item.arrange_number),
            JSON.stringify({ ...item.raw, position: pos++ })
          );
        });
        record.position = pos++;
        others.forEach((item) => {
          multi.hset(
            RESERVATIONS_KEY,
            String(item.arrange_number),
            JSON.stringify({ ...item.raw, position: pos++ })
          );
        });
        multi.hset(RESERVATIONS_KEY, String(num), JSON.stringify(record));
        return multi.exec((err) => callback(err, { arrange_number: num, ...record }));
      }

      return finish();
    });
  });
};

/**
 * Update the status of an existing reservation.
 */
exports.updateStatus = function updateStatus(arrangeNumber, status, callback) {
  const key = String(arrangeNumber);
  redisClient.hget(RESERVATIONS_KEY, key, (err, rawValue) => {
    if (err) return callback(err);
    if (!rawValue) return callback(new Error(`Reservation #${key} not found.`));

    const current = safeParse(rawValue) || {};
    const updated = {
      ...current,
      status,
      updated_at: new Date().toISOString(),
    };

    if (status === 'in_room') {
      // Ensure only one patient is marked in_room at a time.
      return exports.getQueue((qErr, queue) => {
        if (qErr) return callback(qErr);
        const multi = redisClient.multi();
        queue.items.forEach((item) => {
          if (String(item.arrange_number) !== key && item.status === 'in_room') {
            multi.hset(
              RESERVATIONS_KEY,
              String(item.arrange_number),
              JSON.stringify({
                ...item.raw,
                status: 'completed',
                updated_at: new Date().toISOString(),
              })
            );
          }
        });
        multi.hset(RESERVATIONS_KEY, key, JSON.stringify(updated));
        return multi.exec((execErr) => callback(execErr, updated));
      });
    }

    return redisClient.hset(RESERVATIONS_KEY, key, JSON.stringify(updated), (setErr) =>
      callback(setErr, updated)
    );
  });
};

/**
 * Call the next confirmed (or waiting) patient into the room,
 * marking any currently in-room patient as completed.
 */
exports.callNext = function callNext(callback) {
  exports.getQueue((err, queue) => {
    if (err) return callback(err);

    const nextPatient = queue.nextUp;
    if (!nextPatient) {
      // Still complete anyone currently in the room if no one is waiting.
      if (queue.current) {
        return exports.updateStatus(queue.current.arrange_number, 'completed', (uErr) =>
          callback(uErr, null)
        );
      }
      return callback(null, null);
    }

    return exports.updateStatus(nextPatient.arrange_number, 'in_room', (uErr, updated) =>
      callback(uErr, updated)
    );
  });
};

/**
 * Remove a reservation from the queue.
 */
exports.removeReservation = function removeReservation(arrangeNumber, callback) {
  const key = String(arrangeNumber);
  redisClient.hdel(RESERVATIONS_KEY, key, (err, deleted) => callback(err, deleted));
};

/**
 * Atomically replace or reorder reservations.
 * Supports:
 *  - Legacy: { response: { data: [{ arrange_number, reservation_data }, ...] } }
 *  - Order array: { order: [ticket1, ticket2, ...] }
 */
exports.rearrangeReservations = function rearrangeReservations(data, callback) {
  if (data && Array.isArray(data.order)) {
    return exports.getQueue((err, queue) => {
      if (err) return callback(err);
      const byKey = new Map(queue.items.map((item) => [String(item.arrange_number), item]));
      const multi = redisClient.multi();
      let pos = 1;

      data.order.forEach((ticket) => {
        const key = String(ticket);
        const item = byKey.get(key);
        if (item) {
          multi.hset(
            RESERVATIONS_KEY,
            key,
            JSON.stringify({
              ...item.raw,
              position: pos++,
              updated_at: new Date().toISOString(),
            })
          );
          byKey.delete(key);
        }
      });

      // Keep any items not explicitly listed in order at the end.
      byKey.forEach((item, key) => {
        multi.hset(
          RESERVATIONS_KEY,
          key,
          JSON.stringify({
            ...item.raw,
            position: pos++,
            updated_at: new Date().toISOString(),
          })
        );
      });

      return multi.exec((execErr) => callback(execErr));
    });
  }

  const list = data && data.response && data.response.data;
  if (!list || typeof list !== 'object') {
    return callback(new Error('Invalid rearrange_reservation payload.'));
  }

  const multi = redisClient.multi();
  multi.del(RESERVATIONS_KEY);

  let pos = 1;
  Object.keys(list).forEach((key) => {
    const entry = list[key];
    if (entry && entry.arrange_number !== undefined && entry.reservation_data) {
      const payload =
        typeof entry.reservation_data === 'string'
          ? safeParse(entry.reservation_data) || {}
          : entry.reservation_data;
      multi.hset(
        RESERVATIONS_KEY,
        String(entry.arrange_number),
        JSON.stringify({
          ...payload,
          position: typeof payload.position === 'number' ? payload.position : pos++,
          updated_at: new Date().toISOString(),
        })
      );
    }
  });

  return multi.exec((execErr) => callback(execErr));
};

/**
 * Clear completed reservations (or the entire queue when includeActive is true).
 */
exports.clearCompleted = function clearCompleted(includeActive, callback) {
  if (includeActive) {
    const multi = redisClient.multi();
    multi.del(RESERVATIONS_KEY);
    multi.del(NEXT_NUMBER_KEY);
    return multi.exec((err) => callback(err));
  }

  return exports.getQueue((err, queue) => {
    if (err) return callback(err);
    const completedKeys = queue.items
      .filter((i) => i.status === 'completed')
      .map((i) => String(i.arrange_number));
    if (completedKeys.length === 0) return callback(null, 0);
    return redisClient.hdel(RESERVATIONS_KEY, ...completedKeys, (delErr, count) =>
      callback(delErr, count)
    );
  });
};

/**
 * Legacy compatibility wrapper kept for bin/www callers.
 */
exports.setData = function setData(data, actionType, callback = () => {}) {
  switch (actionType) {
    case 'add_new_reservation':
      return exports.addReservation(data, callback);
    case 'confirm_reservation': {
      const entry = extractReservationEntry(data);
      if (entry) return exports.addReservation(data, callback);
      const id = data && data.arrange_number;
      return exports.updateStatus(id, 'confirmed', callback);
    }
    case 'is_in': {
      const entry = extractReservationEntry(data);
      if (entry) return exports.addReservation(data, callback);
      const id = data && data.arrange_number;
      return exports.updateStatus(id, 'in_room', callback);
    }
    case 'complete_reservation':
      return exports.updateStatus(data && data.arrange_number, 'completed', callback);
    case 'rearrange_reservation':
      return exports.rearrangeReservations(data, callback);
    case 'remove_reservation':
      return exports.removeReservation(data && data.arrange_number, callback);
    case 'call_next':
      return exports.callNext(callback);
    case 'clear_completed':
      return exports.clearCompleted(false, callback);
    case 'reset_queue':
      return exports.clearCompleted(true, callback);
    default:
      return callback(new Error(`Unknown action type: ${actionType}`));
  }
};
