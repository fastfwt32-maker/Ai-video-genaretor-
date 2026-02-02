/**
 * JOB QUEUE SYSTEM
 * File: queue.js
 */
const { Queue, QueueEvents } = require('bullmq');
const Redis = require('ioredis');

// اتصال Redis (يفضل استخدام Upstash أو Redis Cloud عند النشر)
const redisConnection = new Redis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
    maxRetriesPerRequest: null // مطلوب لـ BullMQ
});

// 1. إنشاء الطوابير لمختلف المهام
const imageQueue = new Queue('image-generation', { connection: redisConnection });
const voiceQueue = new Queue('voice-generation', { connection: redisConnection });
const renderQueue = new Queue('video-render', { connection: redisConnection });

// 2. وظيفة إضافة المهام بشكل احترافي
const addJob = async (queue, data, priority = 1) => {
    try {
        const job = await queue.add('main_task', data, {
            priority,
            attempts: 3, // إعادة المحاولة 3 مرات في حال فشل الـ AI API
            backoff: {
                type: 'exponential',
                delay: 2000 // الانتظار بين المحاولات
            },
            removeOnComplete: true, // مسح المهمة من الذاكرة بعد النجاح لتوفير المساحة
            removeOnFail: false    // ترك المهام الفاشلة للتحقيق فيها (Debug)
        });
        
        console.log(`📡 Job ${job.id} added to ${queue.name}`);
        return job.id;
    } catch (error) {
        console.error(`❌ Failed to add job to queue: ${error.message}`);
        throw error;
    }
};

// 3. مستمع للأحداث (لتحديث الواجهة بالـ Real-time لاحقاً)
const setupQueueEvents = (queueName) => {
    const events = new QueueEvents(queueName, { connection: redisConnection });
    
    events.on('completed', ({ jobId }) => {
        console.log(`✅ Job ${jobId} in ${queueName} is done!`);
    });

    events.on('failed', ({ jobId, failedReason }) => {
        console.error(`🚨 Job ${jobId} in ${queueName} failed: ${failedReason}`);
    });
};

// تفعيل المستمعين
setupQueueEvents('image-generation');
setupQueueEvents('video-render');

module.exports = {
    imageQueue,
    voiceQueue,
    renderQueue,
    addJob,
    redisConnection
};
