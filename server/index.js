import './config/env.js';
import express from 'express';
import cors from 'cors';

import connectDB from './mongodb/connect.js';
import postRoutes from './routes/postRoutes.js';
import dalleRoutes from './routes/dalleRoutes.js';

const requiredEnvVars = [
    'OPENAI_API_KEY',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
];

const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);
const mongoUri = process.env.MONGODB_URI || process.env.MONGODB_URL;

if (!mongoUri) {
    missingEnvVars.push('MONGODB_URI');
}

if (missingEnvVars.length > 0) {
    console.error(
        `Missing required environment variables: ${missingEnvVars.join(', ')}`
    );
    console.error('Copy server/.env.example to server/.env and fill in your values.');
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.use('/api/v1/post', postRoutes);
app.use('/api/v1/dalle', dalleRoutes);

app.get('/', (req, res) => {
    res.send('Hello from DALL-E!');
});

const startServer = async () => {
    try {
        await connectDB(mongoUri, process.env.MONGODB_DB_NAME);
        app.listen(PORT, () =>
            console.log(`Server has started on http://localhost:${PORT}`)
        );
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
