/**
 * VIDEO STITCHER SERVICE
 * File: stitcher.js
 */
const path = require('path');

exports.prepareComplexFilter = (scenes) => {
    let filter = '';
    let inputs = '';
    
    scenes.forEach((_, i) => {
        // نربط كل فيديو [v] مع صوته [a]
        inputs += `[${i}:v][${i}:a]`;
    });
    
    // فلتر الـ Concat للدمج النهائي
    filter = `${inputs}concat=n=${scenes.length}:v=1:a=1[v][a]`;
    
    return filter;
};
