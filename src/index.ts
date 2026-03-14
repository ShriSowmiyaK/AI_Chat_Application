
import { GoogleGenerativeAI } from '@google/generative-ai';
import readline from 'readline';
import { getSession, updateSession } from './database.js';
import type{ chatMessage } from './types.js';

const genAi = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function chat() {
  const sessionId = "user_01"; 
  let session = await getSession(sessionId);
  let messages: chatMessage[] = session?.messages || [];
  
  console.log("Memory Coach Active. Type 'exit' to quit.");

  rl.on('line', async (input) => {
    if (input.toLowerCase() === 'exit') process.exit();

    messages.push({ role: 'user', content: input });


    const contextWindow = messages.slice(-10);

    const model = genAi.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent({ 
      contents: contextWindow.map(m => ({ role: m.role, parts: [{ text: m.content }] })) 
    });
    
    const aiText = result.response.text();
    messages.push({ role: 'model', content: aiText });
    
    await updateSession(sessionId, messages);
    console.log(`\nAI: ${aiText}\n`);
  });
}
chat();