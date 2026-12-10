// .filter() (শর্তসাপেক্ষে ডাটা ছাঁকনি করা)
const orders = [
  { id: 1, name: "Arif", isPaid: true },
  { id: 2, name: "Nadia", isPaid: false },
  { id: 3, name: "Karim", isPaid: true }
];

const paidOrders = orders.filter(order => order.isPaid === true);
// // এটি শুধু Arif এবং Karim-এর ডাটা রাখবে 