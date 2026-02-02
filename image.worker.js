/**
 * IMAGE PROCESSING WORKER
 * File: image.worker.js
 */
const { Worker } = require('bullmq');
const imageGenerator = require('./imageGenerator');
const { Project } = require('./database');
const Redis = require('ioredis');

const connection = new Redis(process.env.REDIS_URL);

const imageWorker = new Worker('image-generation', async (job) => {
    const { projectId, sceneIndex, prompt, style } = job.data;
    
    console.log(`🎨 Processing Image for Project: ${projectId}, Scene: ${sceneIndex}`);

    try {
        // 1. توليد الصورة عبر الـ API
        const imageUrl = await imageGenerator.generateImage(prompt, projectId, sceneIndex);

        // 2. تحديث المشروع في قاعدة البيانات
        const project = await Project.findById(projectId);
        if (project) {
            project.scenes[sceneIndex].imagePath = imageUrl;
            await project.save();
        }

        console.log(`✅ Image Generated and Saved: ${imageUrl}`);
        return { imageUrl };
    } catch (error) {
        console.error(`❌ Worker Error (Image): ${error.message}`);
        throw error; // سيؤدي لإعادة المحاولة تلقائياً حسب إعدادات الـ Queue
    }
}, { connection });

module.exports = imageWorker;
