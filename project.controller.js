/**
 * PROJECT CONTROLLER
 * File: project.controller.js
 */

const { Project } = require('./database');
const { validationResult } = require('express-validator');

// @desc    Create a new project
// @route   POST /api/v1/projects/create
exports.createProject = async (req, res, next) => {
    try {
        // التحقق من الأخطاء في البيانات المدخلة
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }

        const { title, ratio } = req.body;

        // إنشاء المشروع بربطه بـ ID المستخدم (من التوكن)
        const project = await Project.create({
            userId: req.user.id,
            title,
            ratio,
            status: 'draft',
            scenes: [] // يبدأ بمشاهد فارغة
        });

        res.status(201).json({
            success: true,
            message: 'Project initialized successfully',
            data: project
        });

    } catch (error) {
        next(error); // تمرير الخطأ لـ errorHandler في server.js
    }
};

// @desc    Get all projects for the logged-in user
exports.getUserProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({ userId: req.user.id }).sort('-createdAt');
        
        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single project details
exports.getProjectById = async (req, res, next) => {
    try {
        const project = await Project.findOne({ 
            _id: req.params.id, 
            userId: req.user.id 
        });

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        res.status(200).json({ success: true, data: project });
    } catch (error) {
        next(error);
    }
};

// @desc    Update project scenes (Auto-save feature)
exports.updateProjectScenes = async (req, res, next) => {
    try {
        const { scenes } = req.body;
        
        const project = await Project.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            { scenes },
            { new: true, runValidators: true }
        );

        res.status(200).json({ success: true, data: project });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete project
exports.deleteProject = async (req, res, next) => {
    try {
        const project = await Project.findOneAndDelete({ 
            _id: req.params.id, 
            userId: req.user.id 
        });

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        // ملاحظة: هنا يجب إضافة كود لحذف الملفات المرتبطة من الـ Storage (S3 أو Local)
        
        res.status(200).json({ success: true, message: 'Project deleted' });
    } catch (error) {
        next(error);
    }
};
