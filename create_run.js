import 'dotenv/config';
import { openai } from './config.js';
import { createReadStream } from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();





// Run the assistant's thread
async function runThread() {
    const run = await openai.beta.threads.runs.create(
      threadID,
      { assistant_id: asstID }
    );
    console.log(run);
  }
 

  // Get the current run
const currentRun = await openai.beta.threads.runs.retrieve(
    threadID,
    "run_8VOULrwyRIGMtvjdB328BrKB"
  );
  console.log("Run status: " + currentRun.status);
