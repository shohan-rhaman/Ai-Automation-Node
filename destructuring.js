const webhookData = {
  event: "order.created",
  customer: { name: "Arif", email: "arif@example.com", isPaid: true }
};

// Destructuring করে নাম ও ইমেইল বের করা
const {name, email} = webhookData.customer;


console.log(name, email) // Output: Arif arif@example.com