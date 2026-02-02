/**
 * PROJECT ROUTES
 * File: project.routes.js
 * Description: API endpoints for managing AI Video projects.
 */

const express = require('express');
const router = express.Router();
const projectController = require('./project.controller');
const { body } = require('express-validator'); // للتأكد من صحة البيانات
const authMiddleware = require('./auth').protect; // حماية المسارات

// --- تعريف القواعد (Validators) ---
const projectValidation = [
    body('title').notEmpty().withMessage('Project title is required').trim().escape(),
    body('ratio').isIn(['16:9', '9:16', '1:1']).withMessage('Invalid aspect ratio')
];

// --- المسارات ---

// 1. إنشاء مشروع جديد
router.post(
    '/create', 
    authMiddleware, 
    projectValidation, 
    projectController.createProject
);

// 2. جلب كل مشاريع المستخدم الحالي
router.get(
    '/my-projects', 
    authMiddleware, 
    projectController.getUserProjects
);

// 3. جلب بيانات مشروع محدد (بالإضافة إلى حالة الـ Render)
router.get(
    '/:id', 
    authMiddleware, 
    projectController.getProjectById
);

// 4. تحديث مشاهد المشروع (أثناء التعديل في Timeline)
router.put(
    '/:id/update-scenes', 
    authMiddleware, 
    projectController.updateProjectScenes
);

// 5. حذف مشروع بالكامل مع ملفاته
router.delete(
    '/:id', 
    authMiddleware, 
    projectController.deleteProject
);

module.exports = router;
