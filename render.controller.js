/**
 * RENDER CONTROLLER
 * File: render.controller.js
 */

const { renderQueue, addJobToQueue } = require('./queue');
const { Project } = require('./database');

exports.startRender = async (req, res, next) => {
    try {
        const { projectId } = req.body;

        // جلب بيانات المشروع للتأكد من اكتمال العناصر (الصور والأصوات)
        const project = await Project.findById(projectId);
        if (!project) return res.status(404).json({ message: "Project not found" });

        // إضافة مهمة الرندر للطابور (العمل الثقيل يبدأ هنا)
        const jobId = await addJobToQueue(renderQueue, {
            projectId: project._id,
            scenes: project.scenes,
            ratio: project.ratio,
            userId: req.user.id
        });

        // تحديث حالة المشروع في قاعدة البيانات
        project.status = 'processing';
        await project.save();

        res.status(202).json({
            success: true,
            message: "Final rendering initiated",
            jobId: jobId
        });

    } catch (error) {
        next(error);
    }
};

exports.getRenderStatus = async (req, res, next) => {
    // كود لاستبيان حالة المهمة من طابور BullMQ
    // (سنقوم بتفصيله في جزء الـ Workers)
};
