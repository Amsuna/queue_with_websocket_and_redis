const socketIo = require('socket.io');

module.exports = function connectToSocket(server, redisService) {
  const io = socketIo(server);

  function broadcastQueue() {
    redisService.getQueue((err, queue) => {
      if (err) {
        console.error('Failed to read queue from Redis:', err.message);
        io.emit('queue_error', { message: 'Unable to load queue from Redis.' });
        return;
      }
      io.emit('queue_updated', queue);
      // Keep legacy event for backward compatibility with older clients.
      io.emit('chat message', queue.raw);
    });
  }

  function handleAction(socket, actionType, payload, extra) {
    redisService.setData(payload, actionType, (err, result) => {
      if (err) {
        console.error(`Socket action "${actionType}" failed:`, err.message);
        socket.emit('queue_error', { message: err.message });
        return;
      }
      if (extra && typeof extra.onSuccess === 'function') {
        extra.onSuccess(result);
      }
      broadcastQueue();
    });
  }

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // Send the current queue snapshot immediately upon connection.
    redisService.getQueue((err, queue) => {
      if (err) {
        socket.emit('queue_error', { message: 'Redis is currently unavailable.' });
        return;
      }
      socket.emit('queue_updated', queue);
      socket.emit('chat message', queue.raw);
    });

    socket.on('get_queue', () => {
      redisService.getQueue((err, queue) => {
        if (err) {
          socket.emit('queue_error', { message: 'Redis is currently unavailable.' });
          return;
        }
        socket.emit('queue_updated', queue);
      });
    });

    socket.on('add_new_reservation', (msg) => {
      handleAction(socket, 'add_new_reservation', msg);
    });

    socket.on('confirm_reservation', (msg) => {
      handleAction(socket, 'confirm_reservation', msg);
    });

    socket.on('is_in', (msg) => {
      handleAction(socket, 'is_in', msg, {
        onSuccess(updated) {
          if (updated) {
            io.emit('patient_called', {
              arrange_number: msg && msg.arrange_number,
              name: updated.name,
            });
          }
        },
      });
    });

    socket.on('complete_reservation', (msg) => {
      handleAction(socket, 'complete_reservation', msg);
    });

    socket.on('remove_reservation', (msg) => {
      handleAction(socket, 'remove_reservation', msg);
    });

    socket.on('rearrange_reservation', (msg) => {
      handleAction(socket, 'rearrange_reservation', msg);
    });

    socket.on('call_next', () => {
      handleAction(socket, 'call_next', {}, {
        onSuccess(calledPatient) {
          if (calledPatient) {
            io.emit('patient_called', { name: calledPatient.name });
          }
        },
      });
    });

    socket.on('clear_completed', () => {
      handleAction(socket, 'clear_completed', {});
    });

    socket.on('reset_queue', () => {
      handleAction(socket, 'reset_queue', {});
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};
