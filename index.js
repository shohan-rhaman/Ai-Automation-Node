import 'dotenv/config'; // .env ফাইল থেকে গোপন কী লোড করার জন্য
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json());

// Gemini AI ইনিশিয়ালাইজ করা (এটি স্বয়ংক্রিয়ভাবে .env থেকে GEMINI_API_KEY নিয়ে নেবে)
const ai = new GoogleGenAI({});


app.post('/webhook/ai-reply', async(req, res)=>{
    try{
        const {customerName, question} = req.body;

        if(!question){
            return res.status(400).json({ error: "Question is required!"})
        }

        console.log(`${customerName || 'customer'} - question is being processed...`);

        // Gemini AI-কে প্রম্পট পাঠানো এবং উত্তরের জন্য অপেক্ষা (await) করা
        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: `You are a helpful AI customer support assistant. Reply politely in short to ${customerName || 'the customer'}. Their message: "${question}"`,
        });


        // AI-এর তৈরি উত্তর ক্লায়েন্ট বা n8n-এ ফেরত পাঠানো
        res.status(200).json({
            status: "success",
            customer: customerName,
            aiResponse: response.text
        });


    }catch(error){
        console.error("AI Error:", error.message);
        res.status(500).json("Ai has been failed to make the answer")
    }
})


app.listen(PORT, ()=>{
    console.log(`AI automation server is running on: http://localhost:${PORT}`)
})