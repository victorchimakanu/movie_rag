import 'dotenv/config';
import { openai } from './config.js';
import { createReadStream } from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();


// Assistant variables
const asstID = "asst_7hWGZU38Uk8nI5BfjRtCEe0w";

// Create a thread
const thread = await openai.beta.threads.create();
console.log(thread)


