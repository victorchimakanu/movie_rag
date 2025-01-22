import 'dotenv/config';
import { openai } from './config.js';
import { createReadStream } from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();


// Assistant variables
const asstID = "asst_7hWGZU38Uk8nI5BfjRtCEe0w";


// Create a message for the thread
async function createMessage() {
    const threadMessages = await openai.beta.threads.messages.create(
      threadID,
      { role: "user", content: "Can you recommend a comedy?" }
    );
    console.log(threadMessages)
  }