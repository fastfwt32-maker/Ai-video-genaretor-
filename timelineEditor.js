/**
 * TIMELINE EDITOR COMPONENT
 * File: timelineEditor.js
 */
export class TimelineEditor {
    constructor(app) {
        this.app = app;
        this.container = document.getElementById('timeline-editor');
    }

    render() {
        this.container.innerHTML = this.app.state.scenes.map((scene, index) => `
            <div class="scene-card" data-index="${index}">
                <div class="scene-header">
                    <span>مشهد ${index + 1}</span>
                    <button onclick="deleteScene(${index})"><i class="fas fa-trash"></i></button>
                </div>
                <div class="scene-image-preview" style="background-image: url('${scene.imagePath || 'placeholder.jpg'}')">
                    ${!scene.imagePath ? '<div class="loader-mini"></div>' : ''}
                </div>
                <div class="scene-content">
                    <p contenteditable="true" onblur="updateSceneText(${index}, this.innerText)">
                        ${scene.voiceoverText}
                    </p>
                </div>
                <div class="scene-duration">${scene.duration}s</div>
            </div>
        `).join('');

        // إضافة زر إضافة مشهد جديد في النهاية
        this.container.innerHTML += `
            <div class="add-scene-placeholder" onclick="addNewScene()">
                <i class="fas fa-plus-circle"></i>
                <span>إضافة مشهد</span>
            </div>
        `;
    }
}
