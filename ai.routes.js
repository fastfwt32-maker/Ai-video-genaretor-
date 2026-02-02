/**
 * AI CORE ROUTES
 * File: ai.routes.js
 */

const express = require('express');
const router = express.Router();
const aiController = require('./ai.controller');
const { protect } = require('./auth'); // لضمان أن المستخدم مسجل دخول

// مسار توليد السيناريو (Script Writer)
router.post('/generate-script', protect, aiController.generateScript);

// مسار توليد الصور لكل مشهد
router.post('/generate-image', protect, aiController.generateImage);

// مسار تحويل النص إلى صوت (Voiceover)
router.post('/generate-voice', protect, aiController.generateVoice);

// مسار توليد الموسيقى الخلفية
router.post('/generate-music', protect, aiController.generateMusic);

module.exports = router;
