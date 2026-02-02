/**
 * CORE FRONTEND ENGINE
 * File: app.js
 */
import { PromptBox } from './promptBox.js';
import { TimelineEditor } from './timelineEditor.js';
import { VideoPreview } from './videoPreview.js';

class App {
    constructor() {
        this.state = {
            projectId: null,
            scenes: [],
            isRendering: false,
            currentActiveScene: 0
        };

        this.init();
    }

    async init() {
        console.log("🚀 AI Video Studio Initialized");
        
        // ربط الـ Components بالـ DOM
        this.promptBox = new PromptBox(this);
        this.timeline = new TimelineEditor(this);
        this.preview = new VideoPreview(this);

        // التحقق مما إذا كان المشروع موجوداً (في حالة التعديل)
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('id')) {
            await this.loadProject(urlParams.get('id'));
        }
    }

    // وظيفة بدء توليد المشروع من فكرة
    async generateFullProject(idea) {
        try {
            this.showLoading(true);
            const response = await fetch('/api/v1/ai-engine/generate-script', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: idea })
            });
            
            const result = await response.json();
            this.state.scenes = result.data.scenes;
            this.timeline.render(); // تحديث الواجهة
        } catch (error) {
            alert("حدث خطأ أثناء توليد السيناريو");
        } finally {
            this.showLoading(false);
        }
    }

    // وظيفة الرندر النهائي (التي سألت عنها!)
    async startFinalRender() {
        if (this.state.scenes.length === 0) return alert("أضف بعض المشاهد أولاً!");

        const response = await fetch('/api/v1/render-engine/start-render', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ projectId: this.state.projectId })
        });

        const data = await response.json();
        if (data.success) {
            this.monitorProgress(data.jobId);
        }
    }

    monitorProgress(jobId) {
        // نظام استبيان (Polling) لمعرفة حالة الفيديو
        const interval = setInterval(async () => {
            const res = await fetch(`/api/v1/render-engine/status/${jobId}`);
            const status = await res.json();
            
            if (status.state === 'completed') {
                clearInterval(interval);
                this.preview.showDownloadLink(status.videoUrl);
            }
        }, 3000);
    }

    showLoading(show) {
        // منطق إظهار الـ Spinner
    }
}

const aiApp = new App();
