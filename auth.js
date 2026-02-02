/**
 * AUTHENTICATION MIDDLEWARE
 * File: auth.js
 */
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: "غير مسموح لك بالدخول، يرجى تسجيل الدخول أولاً" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // إضافة بيانات المستخدم للطلب
        next();
    } catch (err) {
        return res.status(401).json({ message: "انتهت صلاحية الجلسة" });
    }
};
