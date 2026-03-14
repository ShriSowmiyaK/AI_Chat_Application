import type{ chatMessage } from "./types.js";
import { MongoClient } from "mongodb";
import dotenv from 'dotenv';
dotenv.config();

const client = new MongoClient(process.env.MONGO_URI as string);

export async function getSession(sessionId:string){
    await client.connect();
    const db =  client.db("chat_db");
    return await db.collection<any>('sessions').findOne({ sessionId });
}

export async function updateSession(sessionId: string, messages: chatMessage[]) {
  const db = client.db('chat_db');
  await db.collection('sessions').updateOne(
    { sessionId },
    { $set: { messages, lastUpdated: new Date() } },
    { upsert: true }
  );
}