/**
 * ANIMATION GENERATOR ENGINE
 * File: animationGenerator.js
 */
exports.applyMotion = async (imagePath, zoomType = 'in') => {
    // هذا الكود يجهز "الفلاتر" لـ FFmpeg لجعل الصورة تتحرك
    const filters = {
        'in': "zoompan=z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'",
        'out': "zoompan=z='max(1.5-0.0015,1)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'",
        'pan': "zoompan=z=1.2:x='if(lte(on,1),0,x+0.5)':y='ih/2-(ih/zoom/2)':d=125"
    };
    return filters[zoomType] || filters['in'];
};
