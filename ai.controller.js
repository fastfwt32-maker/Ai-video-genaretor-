/**
 * AI CONTROLLER
 * File: ai.controller.js
 */

const { addJobToQueue, imageQueue, animationQueue } = require('./queue');
const scriptWriter = require('./scriptWriter');
const { Project } = require('./database');

// @desc    Generate Script from a simple prompt
exports.generateScript = async (req, res, next) => {
    try {
        const { prompt, language, tone } = req.body;

        if (!prompt) return res.status(400).json({ message: "Prompt is required" });

        // استدعاء محرك كتابة السيناريو (مثل GPT-4)
        const script = await scriptWriter.generate(prompt, language, tone);

        res.status(200).json({
            success: true,
            data: script // سيعود بمصفوفة من المشاهد (Scenes)
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Generate Image for a specific scene
exports.generateImage = async (req, res, next) => {
    try {
        const { projectId, sceneIndex, prompt, style } = req.body;

        // إضافة المهمة إلى طابور الصور (Image Worker سيقوم بالتنفيذ)
        const jobId = await addJobToQueue(imageQueue, {
            projectId,
            sceneIndex,
            prompt,
            style,
            userId: req.user.id
        });

        res.status(202).json({
            success: true,
            message: "Image generation started in background",
            jobId: jobId
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Convert scene text to AI Voiceover
exports.generateVoice = async (req, res, next) => {
    try {
        const { projectId, sceneIndex, text, voiceId } = req.body;

        // سيتم استدعاء محرك الصوت هنا (مثل ElevenLabs)
        // سنضع المهمة في طابور الـ Render لاحقاً أو معالجتها فوراً حسب الضغط
        res.status(200).json({ success: true, message: "Voice request received" });
    } catch (error) {
        next(error);
    }
};

// @desc    Generate Background Music
exports.generateMusic = async (req, res, next) => {
    try {
        const { projectId, mood, duration } = req.body;
        // منطق توليد الموسيقى
        res.status(200).json({ success: true, message: "Music composition started" });
    } catch (error) {
        next(error);
    }
};
