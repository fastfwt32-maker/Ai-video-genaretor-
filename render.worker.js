/**
 * FINAL VIDEO RENDER WORKER
 * File: render.worker.js
 */
const { Worker } = require('bullmq');
const { Project } = require('./database');
const ffmpegEngine = require('./ffmpeg');
const Redis = require('ioredis');

const connection = new Redis(process.env.REDIS_URL);

const renderWorker = new Worker('video-render', async (job) => {
    const { projectId, scenes, ratio } = job.data;
    
    try {
        console.log(`🎬 Starting Master Render for Project: ${projectId}`);

        // 1. تحديث الحالة إلى "جاري المعالجة"
        await Project.findByIdAndUpdate(projectId, { status: 'processing' });

        // 2. استدعاء محرك FFmpeg لتجميع المشاهد
        // هذا المحرك سنقوم بكتابته في ملف ffmpeg.js
        const finalVideoPath = await ffmpegEngine.createVideo(projectId, scenes, ratio);

        // 3. تحديث المشروع بالحالة النهائية ورابط الفيديو
        await Project.findByIdAndUpdate(projectId, { 
            status: 'completed',
            finalVideoUrl: finalVideoPath
        });

        console.log(`🎉 Video Rendered Successfully: ${finalVideoPath}`);
        return { finalVideoPath };

    } catch (error) {
        await Project.findByIdAndUpdate(projectId, { status: 'failed' });
        console.error(`❌ Render Worker Failed: ${error.message}`);
        throw error;
    }
}, { connection });

module.exports = renderWorker;
