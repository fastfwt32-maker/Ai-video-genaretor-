/**
 * AI PROMPT BOX COMPONENT
 * File: promptBox.js
 */
export class PromptBox {
    constructor(app) {
        this.app = app;
        this.container = document.getElementById('prompt-box-container');
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="ai-input-wrapper">
                <textarea id="main-prompt" placeholder="صف فكرة الفيديو الخاص بك بالتفصيل... (مثلاً: قصة قصيرة عن رائد فضاء يكتشف حضارة تحت الماء)"></textarea>
                <div class="options-grid">
                    <select id="voice-selection">
                        <option value="ar-male-1">صوت رجل - فخم</option>
                        <option value="ar-female-1">صوت امرأة - ناعم</option>
                    </select>
                    <select id="video-style">
                        <option value="cinematic">سينمائي</option>
                        <option value="anime">أنمي</option>
                        <option value="3d-render">3D Render</option>
                    </select>
                </div>
                <button id="magic-generate-btn" class="btn-magic">
                    <i class="fas fa-sparkles"></i> توليد السيناريو والمشاهد
                </button>
            </div>
        `;

        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('magic-generate-btn').addEventListener('click', () => {
            const prompt = document.getElementById('main-prompt').value;
            if (!prompt) return alert("من فضلك ادخل فكرتك أولاً!");
            
            this.app.generateFullProject(prompt);
        });
    }
}
