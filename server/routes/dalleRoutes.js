import '../config/env.js';
import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

router.route('/').get((req, res) => {
    res.send('Hello from DALL-E!');
});

router.route('/').post(async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
            return res.status(400).json({ message: 'A valid prompt is required.' });
        }

        const aiResponse = await openai.images.generate({
            model: process.env.OPENAI_IMAGE_MODEL || 'dall-e-2',
            prompt: prompt.trim(),
            n: 1,
            size: '1024x1024',
            response_format: 'b64_json',
        });

        const image = aiResponse.data[0]?.b64_json;

        if (!image) {
            return res.status(500).json({ message: 'No image was returned from OpenAI.' });
        }

        res.status(200).json({ photo: image });
    } catch (error) {
        console.error('DALL-E error:', error);
        const message =
            error?.response?.data?.error?.message ||
            error?.message ||
            'Image generation failed.';
        res.status(error?.status || 500).json({ message });
    }
});

export default router;
