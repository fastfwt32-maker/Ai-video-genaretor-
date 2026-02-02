/**
 * AI SCRIPT WRITER ENGINE
 * File: scriptWriter.js
 */
const { OpenAI } = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.generate = async (userPrompt, language = 'ar', tone = 'professional') => {
    try {
        const systemPrompt = `
            You are a professional video scriptwriter. 
            Create a structured script for a video based on the user's idea.
            Output MUST be in JSON format:
            {
                "title": "Video Title",
                "scenes": [
                    {
                        "sceneNumber": 1,
                        "visualPrompt": "Detailed description for AI image generation",
                        "voiceoverText": "The actual narration text",
                        "duration": 5
                    }
                ]
            }
            Language: ${language}. Tone: ${tone}.
        `;

        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("Script Generation Error:", error);
        throw new Error("Failed to craft the script.");
    }
};
