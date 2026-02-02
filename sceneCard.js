/**
 * SCENE CARD COMPONENT (Frontend)
 * File: sceneCard.js
 */
export const createSceneCard = (scene, index) => {
    return `
        <div class="scene-card" draggable="true" id="scene-${index}">
            <div class="drag-handle"><i class="fas fa-grip-vertical"></i></div>
            <img src="${scene.imagePath}" alt="Scene Image">
            <div class="scene-info">
                <textarea onchange="updateText(${index}, this.value)">${scene.voiceoverText}</textarea>
                <div class="scene-meta">
                    <span><i class="fas fa-clock"></i> ${scene.duration}s</span>
                    <span><i class="fas fa-music"></i> AI Voice</span>
                </div>
            </div>
        </div>
    `;
};
