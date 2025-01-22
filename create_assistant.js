import 'dotenv/config';
import { openai } from './config.js';
import dotenv from 'dotenv';

dotenv.config();


// // Then create the assistant without the files parameter
async function createAssistant() {
    const myAssistant = await openai.beta.assistants.create({
      instructions: "You are great at recommending movies. When asked a question, use the information in the provided file to form a friendly response. If you cannot find the answer in the file, do your best to infer what the answer should be.",
      name: "Movie Expert",
      tools: [{ type: "file_search" }],
      model: "gpt-4-1106-preview"
    });
    console.log(myAssistant);
  }
  createAssistant()
  //Gives you assistant ID 
  