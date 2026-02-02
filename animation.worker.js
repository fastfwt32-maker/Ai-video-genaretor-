/**
 * ANIMATION WORKER
 * File: animation.worker.js
 */
const { Worker } = require('bullmq');
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const Redis = require('ioredis');

const connection = new Redis(process.env.REDIS_URL);

const animationWorker = new Worker('animation-generation', async (job) => {
    const { imagePath, projectId, sceneIndex } = job.data;
    const outputPath = `./exports/clips/clip_${projectId}_${sceneIndex}.mp4`;

    return new Promise((resolve, reject) => {
        ffmpeg()
            .input(path.join(__dirname, '..', imagePath))
            .loop(5) // مدة كليب المشهد الواحد
            .videoFilters([
                {
                    filter: 'zoompan',
                    options: "z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                }
            ])
            .outputOptions(['-pix_fmt yuv420p', '-c:v libx264'])
            .save(outputPath)
            .on('end', () => resolve({ clipPath: outputPath }))
            .on('error', (err) => reject(err));
    });
}, { connection });
