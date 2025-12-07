const mockData = [
  {
    transactionId: "1234567",
    date: "2023-09-26",
    customerId: "CUST12016",
    customerName: "Neha Yadav",
    phone: "+91 9123456789",
    gender: "Female",
    age: 25,
    category: "Clothing",
    quantity: 1,
    amount: 1000,
    region: "South",
    productId: "PROD0001",
    employeeName: "Harsh Agrawal"
  },
  {
    transactionId: "1234568",
    date: "2023-09-25",
    customerId: "CUST12017",
    customerName: "Arun Kumar",
    phone: "+91 9876543210",
    gender: "Male",
    age: 32,
    category: "Electronics",
    quantity: 2,
    amount: 15000,
    region: "North",
    productId: "PROD0002",
    employeeName: "Priya Singh"
  },
  // Generating 45+ dummy items for pagination testing
  ...Array.from({ length: 45 }).map((_, i) => ({
    transactionId: (1234569 + i).toString(),
    date: "2023-09-24",
    customerId: `CUST${12018 + i}`,
    customerName: i % 2 === 0 ? "Riya Singh" : "Amit Sharma",
    phone: `+91 ${9000000000 + i}`,
    gender: i % 2 === 0 ? "Female" : "Male",
    age: 20 + (i % 30),
    category: i % 3 === 0 ? "Clothing" : (i % 3 === 1 ? "Electronics" : "Home"),
    quantity: (i % 5) + 1,
    amount: (i + 1) * 500,
    region: i % 4 === 0 ? "South" : (i % 4 === 1 ? "North" : (i % 4 === 2 ? "East" : "West")),
    productId: `PROD000${i}`,
    employeeName: i % 2 === 0 ? "Harsh Agrawal" : "Rohan Das"
  }))
];

module.exports = { mockData };