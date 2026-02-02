/**
 * AI VIDEO GENERATOR - CORE SERVER
 * File: server.js
 * Description: The main entry point for the AI Video engine.
 * Author: AI Architecture Team
 */

const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

// استيراد الملحقات الأساسية (سنقوم بإنشائها في الخطوات القادمة)
const { connectDB } = require('./database');
const { errorHandler } = require('./api'); // وحدة معالجة الأخطاء المركزية

// استيراد المسارات (Routes)
const projectRoutes = require('./project.routes');
const aiRoutes = require('./ai.routes');
const renderRoutes = require('./render.routes');
const authRoutes = require('./auth');

const app = express();
const server = http.createServer(app);

// --- 1. الإعدادات والـ Middleware الاحترافي ---
app.use(helmet({
    contentSecurityPolicy: false, // لضمان عمل واجهات الـ AI الخارجية
}));
app.use(cors({
    origin: '*', // يمكن تحديد الـ Domain الخاص بك لاحقاً للأمان
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(compression()); // لضغط البيانات وتسريع الاستجابة
app.use(morgan('dev')); // لتسجيل حركات الطلبات (Logs)
app.use(express.json({ limit: '100mb' })); // لدعم رفع ملفات الصور والبيانات الكبيرة
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

// --- 2. خدمة الملفات الثابتة (Static Files) ---
// مجلد الواجهة الأمامية
app.use(express.static(path.join(__dirname, 'public')));
// مجلد المخرجات (الفيديوهات والصور المولدة)
app.use('/exports', express.static(path.join(__dirname, 'exports')));

// --- 3. تعريف المسارات (API Endpoints) ---
app.use('/api/v1/auth', authRoutes.router);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/ai-engine', aiRoutes);
app.use('/api/v1/render-engine', renderRoutes);

// مسار افتراضي لاختبار حالة السيرفر
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'Online', 
        engine: 'AI-Video-Production-v1.0',
        timestamp: new Date()
    });
});

// --- 4. معالجة الصفحات (Frontend Routes) ---
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/create', (req, res) => res.sendFile(path.join(__dirname, 'public', 'create.html')));
app.get('/project/:id', (req, res) => res.sendFile(path.join(__dirname, 'public', 'project.html')));

// --- 5. نظام معالجة الأخطاء الشامل ---
app.use(errorHandler);

// --- 6. تشغيل المحرك ---
const PORT = process.env.PORT || 3000;

const startEngine = async () => {
    try {
        console.log('⏳ Initializing connection to database...');
        await connectDB();
        
        server.listen(PORT, () => {
            console.log(`
            =================================================
            🚀 AI VIDEO ENGINE STARTED SUCCESSFULLY
            📡 PORT: ${PORT}
            🌐 URL: http://localhost:${PORT}
            🛡️ SECURITY: Helmet & CORS Enabled
            ⚙️ STATUS: Ready for rendering...
            =================================================
            `);
        });
    } catch (error) {
        console.error('❌ CRITICAL ERROR: Could not start server!', error);
        process.exit(1);
    }
};

startEngine();

// التعامل مع الإغلاق المفاجئ للسيرفر (Graceful Shutdown)
process.on('unhandledRejection', (err) => {
    console.error(`💥 Unhandled Rejection: ${err.message}`);
    server.close(() => process.exit(1));
});
