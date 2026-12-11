import express from "express";

const app = express();
const PORT = 3000;

// বাইরের অ্যাপ থেকে আসা JSON ডাটা পড়ার জন্য এই লাইনটি বাধ্যতামূলক
app.use(express.json()) // 

// ১. সাধারণ টেস্ট রুট (GET)
app.get('/', (req, res)=>{
    res.send('AI Automation Webhook Server is Live!');
});

// ২. আসল Webhook রুট (POST) - যেখানে বাইরের ডাটা এসে জমা হবে
app.post('/webhook/new-lead', (req, res)=>{
    const inCommingData = req.body; // বাইরের অ্যাপ থেকে পাঠানো ডাটা এখানে থাকবে

    // ডাটা প্রসেস করা (ধাপ ১-এর মতো)
    const { name, message } = inCommingData;

    if (!name || !message) {
        return res.status(400).json({ error: "Name and Message are required!" });
    }

    // যে অ্যাপটি ডাটা পাঠিয়েছে (যেমন n8n), তাকে সফলতার রিপ্লাই দেওয়া
    res.status(200).json({
        status: "success",
        reply: `Thank you ${name}, Your message has been received for AI processing.`
    });

});

app.listen(PORT, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
});