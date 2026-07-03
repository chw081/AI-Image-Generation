import '../config/env.js';
import express from 'express';
import { v2 as cloudinary } from 'cloudinary';

import Post from '../mongodb/models/post.js';

const router = express.Router();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

router.route('/').get(async (req, res) => {
    try {
        const posts = await Post.find({}).sort({ _id: -1 });

        res.status(200).json({ success: true, data: posts });
    } catch (error) {
        console.error('Fetch posts error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

router.route('/').post(async (req, res) => {
    try {
        const { name, prompt, photo } = req.body;

        if (!name?.trim() || !prompt?.trim() || !photo) {
            return res.status(400).json({
                success: false,
                message: 'Name, prompt, and photo are required.',
            });
        }

        const photoUrl = await cloudinary.uploader.upload(photo);

        const newPost = await Post.create({
            name: name.trim(),
            prompt: prompt.trim(),
            photo: photoUrl.url,
        });

        res.status(201).json({ success: true, data: newPost });
    } catch (error) {
        console.error('Create post error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
