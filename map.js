// .map() (ডাটার কাঠামো পরিবর্তন করা)
const orders = [
  { id: 1, name: "Arif", isPaid: true },
  { id: 2, name: "Nadia", isPaid: false },
  { id: 3, name: "Karim", isPaid: true }
];
const paidOrders = orders.filter(order => order.isPaid === true);


// API বা AI-তে পাঠানোর জন্য ডাটাকে নতুন ফরম্যাটে সাজানো:
const emailPrompts = paidOrders.map(order =>{
    return `write a thank you email to ${order.name} for order #${order.id}`
});
// Output: ["Write a thank you email to Arif...", "Write a thank you email to Karim..."]