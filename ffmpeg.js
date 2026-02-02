/**
 * FFMPEG VIDEO ENGINE
 * File: ffmpeg.js
 */
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');

exports.createVideo = async (projectId, scenes, ratio) => {
    return new Promise((resolve, reject) => {
        const outputPath = path.join(__dirname, `../exports/videos/final_${projectId}.mp4`);
        const command = ffmpeg();

        // تحديد الأبعاد بناءً على الـ Ratio
        const size = ratio === '16:9' ? '1920x1080' : '1080x1920';

        // إضافة كل مشهد (صورة + صوت)
        scenes.forEach((scene) => {
            if (scene.imagePath && scene.audioPath) {
                command
                    .input(path.join(__dirname, '..', scene.imagePath))
                    .loop(scene.duration || 5) // مدة المشهد
                    .input(path.join(__dirname, '..', scene.audioPath));
            }
        });

        // دمج المشاهد مع انتقالات (Transitions) بسيطة
        command
            .on('start', (cmd) => console.log('FFmpeg started: ' + cmd))
            .on('error', (err) => reject(err))
            .on('end', () => resolve(`/exports/videos/final_${projectId}.mp4`))
            .complexFilter([
                // هنا يمكن إضافة فلتر للـ Transitions بين المشاهد (كود متقدم جداً)
                'concat=n=' + scenes.length + ':v=1:a=1 [v] [a]'
            ], ['v', 'a'])
            .outputOptions([
                '-pix_fmt yuv420p', // لضمان عمل الفيديو على جميع المتصفحات
                '-c:v libx264',     // ترميز H.264
                '-shortest'         // إنهاء الفيديو بانتهاء الصوت
            ])
            .save(outputPath);
    });
};
