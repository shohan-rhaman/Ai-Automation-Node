/*
    =========== Main Concept =================

   - async: যে ফাংশনের ভেতরে API কল বা সময়সাপেক্ষ কাজ হবে, তার নামের আগে async লিখতে হয়।
   - await: যে লাইনটিতে ডাটা আসার জন্য অপেক্ষা করতে হবে (যেমন fetch), তার আগে await লিখতে হয়।
   - try / catch: ইন্টারনেট সংযোগ না থাকলে বা API-তে কোনো সমস্যা হলে প্রোগ্রাম যাতে ক্র্যাশ না করে সুন্দরভাবে এরর দেখায়, সেজন্য কোডকে try { ... } catch (error) { ... } ব্লকের ভেতর রাখা হয়।

*/

// for GET Request
async function getUserForAutomation(){

    try{

        // API-তে রিকোয়েস্ট পাঠানো এবং রেসপন্সের জন্য অপেক্ষা (await)
        const response = await fetch('https://typicode.com');

        // রেসপন্সটিকে JSON ফরম্যাটে রূপান্তর করা
        const user = await response.json();

        // ধাপ ১-এ শেখা Destructuring ব্যবহার করে দরকারি তথ্য বের করা
        const { name, email, company } = user;

        console.log("data got");
        console.log(`AI Prompt: Write a cold email to ${name} (${email}) who works at ${company.name}.`);

    }catch(error){
        console.error("Automaiton has faild", error.message)
    }
}

getUserForAutomation();



//  ========== ডাটা পাঠানো (POST Request) — অটোমেশনের প্রাণ =================== //

const response = await fetch('https://example.com', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json', // সার্ভারকে জানানো যে আমরা JSON ডাটা পাঠাচ্ছি
    },
    body: JSON.stringify({ 
        prompt: "Hello AI", user: "Arif" 
    }) // অবজেক্টকে JSON স্ট্রিং বানিয়ে পাঠানো
})
