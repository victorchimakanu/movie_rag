import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static('./'));
app.use(cors());

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Assistant variables
const asstID = 'asst_7hWGZU38Uk8nI5BfjRtCEe0w';
const threadID = 'thread_0CF6awt9XBHBw2GooOO7xfQb';

// Create a message endpoint
app.post('/create-message', async (req, res) => {
    try {
        const { message } = req.body;
        
        // Create message
        await openai.beta.threads.messages.create(
            threadID,
            { role: "user", content: message }
        );

        // Create run
        const run = await openai.beta.threads.runs.create(
            threadID, 
            { 
                assistant_id: asstID,
                instructions: `Please do not provide annotations in your reply. Only reply about movies in the provided file. If questions are not related to movies, respond with "Sorry, I don't know." Keep your answers short.`
            }
        );

        // Poll for completion
        let currentRun = await openai.beta.threads.runs.retrieve(threadID, run.id);
        while (currentRun.status !== 'completed') {
            await new Promise(resolve => setTimeout(resolve, 1000));
            currentRun = await openai.beta.threads.runs.retrieve(threadID, run.id);
        }

        // Get messages
        const messages = await openai.beta.threads.messages.list(threadID);
        
        res.json({ response: messages.data[0].content[0].text.value });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Failed to process message' });
    }
});

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        // Add basic validation
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Add logging to debug
        console.log('Received message:', message);

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: message }],
        });

        // Add logging to debug
        console.log('OpenAI response:', response);

        res.json({ reply: response.choices[0].message.content });
    } catch (error) {
        console.error('Error in chat endpoint:', error);
        res.status(500).json({ error: 'Failed to get response from OpenAI' });
    }
});

// Add basic error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something broke!' });
});

const startServer = async (retryCount = 0) => {
    const maxRetries = 3;
    const basePort = process.env.PORT || 5005;
    const port = basePort + retryCount;

    try {
        const server = app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });

        // Add error handler
        server.on('error', async (error) => {
            if (error.code === 'EADDRINUSE' && retryCount < maxRetries) {
                console.log(`Port ${port} is in use, trying ${port + 1}...`);
                await startServer(retryCount + 1);
            } else {
                console.error('Error starting server:', error);
            }
        });
    } catch (error) {
        console.error('Error in try-catch:', error);
    }
};

startServer(); 