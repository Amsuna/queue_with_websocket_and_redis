var express = require('express');
var router = express.Router();
var redisService = require('../third_parties/redis');

/* GET Reception Desk home page. */
router.get('/', function(req, res) {
  res.render('index', {
    title: 'طابور العيادة — مكتب الاستقبال',
    page: 'reception',
  });
});

/* GET Waiting Room TV Display page. */
router.get('/display', function(req, res) {
  res.render('display', {
    title: 'طابور العيادة — شاشة الانتظار',
    page: 'display',
  });
});

/* GET current queue snapshot via REST. */
router.get('/api/queue', function(req, res) {
  redisService.getQueue(function(err, queue) {
    if (err) {
      return res.status(503).json({
        error: 'Unable to read queue from Redis.',
        redis: false,
      });
    }
    return res.json({
      redis: redisService.isConnected(),
      ...queue,
    });
  });
});

/* GET healthcheck endpoint for Docker/monitoring. */
router.get('/health', function(req, res) {
  const connected = redisService.isConnected();
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'degraded',
    redis: connected ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()),
  });
});

module.exports = router;
