import 'dotenv/config';
import { openai } from './config.js';
import { createReadStream } from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();


async function uploadAndAttachFile() {
  try {
    // Step 1: Upload the file
    const file = await openai.files.create({
      file: createReadStream('films.txt'),
      purpose: "assistants",
    });
    console.log("File uploaded successfully:", file.id);

    // Step 2: Attach the file to the assistant
    const attachedFile = await openai.beta.assistants.update(
      'asst_7hWGZU38Uk8nI5BfjRtCEe0w',  // your assistant ID
      { 
        file_ids: [file.id]  // Pass the file ID in an array
      }
    );
    console.log("File attached successfully:", attachedFile);
  } catch (error) {
    console.error("Error:", error);
  }
}
uploadAndAttachFile();
