/**
 * RENDER ENGINE ROUTES
 * File: render.routes.js
 */

const express = require('express');
const router = express.Router();
const renderController = require('./render.controller');
const { protect } = require('./auth');

// طلب بدء عملية الـ Rendering النهائية للفيديو
router.post('/start-render', protect, renderController.startRender);

// التحقق من حالة الـ Render (هل انتهى؟ كم النسبة المئوية؟)
router.get('/status/:jobId', protect, renderController.getRenderStatus);

module.exports = router;
