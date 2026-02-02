/**
 * GLOBAL ERROR HANDLER
 * File: api.js
 */
exports.errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    console.error(`🔴 API Error: ${err.message}`);

    res.status(err.statusCode || 500).json({
        success: false,
        error: error.message || 'خطأ في الخادم الداخلي'
    });
};
