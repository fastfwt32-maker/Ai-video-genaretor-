/**
 * AI VOICE GENERATION ENGINE
 * File: voiceGenerator.js
 */
const axios = require('axios');
const fs = require('fs');
const path = require('path');

exports.textToSpeech = async (text, voiceId = 'sarah', projectId, sceneIndex) => {
    try {
        const apiKey = process.env.ELEVENLABS_API_KEY;
        const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`;

        const response = await axios({
            method: 'post',
            url: url,
            data: {
                text: text,
                model_id: "eleven_multilingual_v2",
                voice_settings: { stability: 0.5, similarity_boost: 0.5 }
            },
            headers: {
                'Accept': 'audio/mpeg',
                'xi-api-key': apiKey,
                'Content-Type': 'application/json',
            },
            responseType: 'stream'
        });

        const fileName = `voice_${projectId}_${sceneIndex}.mp3`;
        const filePath = path.join(__dirname, '../exports/audio', fileName);
        const writer = fs.createWriteStream(filePath);

        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
            writer.on('finish', () => resolve(`/exports/audio/${fileName}`));
            writer.on('error', reject);
        });
    } catch (error) {
        console.error("ElevenLabs Error:", error.message);
        throw error;
    }
};
