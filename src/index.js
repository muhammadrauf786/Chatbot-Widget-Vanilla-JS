require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize OpenAI client
// Warning: This requires an OPENAI_API_KEY environment variable
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Configure CORS for external embeds (In production, restrict origin)
app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST']
}));

app.use(express.json());

// Serve static widget files so other websites can link to them
// e.g. <script src="http://yourdomain.com/widget.js"></script>
app.use(express.static(path.join(__dirname, 'public')));

// Chat API Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        
        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Valid messages array is required.' });
        }

        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: 'You are a helpful, concise AI assistant for a website widget.' },
                ...messages
            ]
        });

        res.json({
            reply: completion.choices[0].message.content
        });
    } catch (error) {
        console.error('OpenAI API Error:', error);
        res.status(500).json({ error: 'Failed to process chat request.' });
    }
});

app.listen(PORT, () => {
    console.log(`Chatbot backend running on http://localhost:${PORT}`);
});
