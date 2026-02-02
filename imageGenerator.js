/**
 * AI IMAGE GENERATION ENGINE
 * File: imageGenerator.js
 */
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

exports.generateImage = async (visualPrompt, projectId, sceneIndex) => {
    try {
        const engineId = 'stable-diffusion-v1-6'; // أو sdxl
        const apiHost = 'https://api.stability.ai';
        const apiKey = process.env.STABILITY_API_KEY;

        const response = await axios.post(
            `${apiHost}/v1/generation/${engineId}/text-to-image`,
            {
                text_prompts: [{ text: visualPrompt, weight: 1 }],
                cfg_scale: 7,
                height: 1024,
                width: 1024,
                samples: 1,
                steps: 30,
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: `Bearer ${apiKey}`,
                },
            }
        );

        // حفظ الصورة محلياً (أو رفعها لـ S3 لاحقاً)
        const imageData = response.data.artifacts[0].base64;
        const fileName = `project_${projectId}_scene_${sceneIndex}.png`;
        const filePath = path.join(__dirname, '../exports/images', fileName);

        fs.writeFileSync(filePath, Buffer.from(imageData, 'base64'));

        return `/exports/images/${fileName}`; // المسار الذي سيخزن في الداتابيز
    } catch (error) {
        console.error("Stability AI Error:", error.response?.data || error.message);
        throw error;
    }
};
