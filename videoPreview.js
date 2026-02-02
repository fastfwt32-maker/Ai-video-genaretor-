/**
 * VIDEO PREVIEW COMPONENT
 */
export class VideoPreview {
    constructor(app) {
        this.app = app;
        this.container = document.getElementById('video-preview-container');
    }

    renderPreview(url) {
        this.container.innerHTML = `
            <video controls class="main-video-player">
                <source src="${url}" type="video/mp4">
            </video>
        `;
    }

    showDownloadLink(videoUrl) {
        this.container.innerHTML += `
            <div class="success-overlay">
                <p>✅ اكتمل معالجة الفيديو بنجاح!</p>
                <a href="${videoUrl}" download class="btn-download">
                    <i class="fas fa-download"></i> تحميل الفيديو الآن
                </a>
            </div>
        `;
    }
}
