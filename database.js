/**
 * DATABASE ENGINE
 * File: database.js
 */
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // إعدادات لضمان استقرار الاتصال في بيئة الـ Production
            maxPoolSize: 10, 
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Database Error: ${error.message}`);
        process.exit(1);
    }
};

// --- تعريف هيكل المشروع (Project Schema) ---
const ProjectSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    ratio: { type: String, enum: ['16:9', '9:16', '1:1'], default: '16:9' },
    
    // تفاصيل المشاهد
    scenes: [{
        visualPrompt: String,
        voiceoverText: String,
        imagePath: String,
        audioPath: String,
        clipPath: String, // الفيديو الصغير للمشهد
        duration: { type: Number, default: 5 },
        status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' }
    }],

    status: { 
        type: String, 
        enum: ['draft', 'queued', 'processing', 'completed', 'failed'], 
        default: 'draft' 
    },
    
    finalVideoUrl: String,
    progress: { type: Number, default: 0 }, // نسبة مئوية للـ Render
    errorMessage: String,
    createdAt: { type: Date, default: Date.now }
});

// إضافة Index لتسريع جلب مشاريع المستخدم
ProjectSchema.index({ userId: 1, createdAt: -1 });

const Project = mongoose.model('Project', ProjectSchema);
const User = mongoose.model('User', new mongoose.Schema({
    username: String,
    email: { type: String, unique: true },
    password: { type: String, select: false } // لا يظهر في الاستعلامات العادية للأمان
}));

module.exports = { connectDB, Project, User };
