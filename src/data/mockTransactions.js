// Sample customer names for simulated transactions.
const customers = [
  "Rahul Sharma",
  "Priya Patel",
  "Amit Verma",
  "Neha Singh",
  "Karan Mehta",
  "Ananya Gupta",
  "Rohan Desai",
  "Sneha Joshi",
  "Arjun Nair",
  "Pooja Shah",
  "Vikram Rao",
  "Meera Iyer",
  "Aditya Kulkarni",
  "Ishita Kapoor",
  "Sahil Malhotra",
  "Kavya Reddy",
  "Nikhil Jain",
  "Riya Chawla",
  "Varun Menon",
  "Simran Kaur",
];

// Generate 1,000 simulated transactions.
const transactions = Array.from({ length: 1000 }, (_, index) => {
  const methodPosition = index % 10;

  const paymentMethod =
    methodPosition < 5
      ? "UPI"
      : methodPosition < 8
        ? "Card"
        : methodPosition === 8
          ? "Net Banking"
          : "Wallet";

  // Distribute transaction statuses across different dates.
  const statusPosition = (index * 7) % 1000;

  const status =
    statusPosition < 750
      ? "success"
      : statusPosition < 900
        ? "failed"
        : "pending";

  // Select a customer using the current index.
  const customerIndex = index % customers.length;

  // Generate a date within the last 90 days.
  const date = new Date();
  date.setUTCHours(12, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() - (index % 90));

  return {
    id: `TXN${String(index + 1001).padStart(6, "0")}`,
    customer: customers[customerIndex],
    customerId: `CUS${String(customerIndex + 1).padStart(4, "0")}`,
    amount: 500 + ((index * 137) % 49501),
    status: status,
    date: date.toISOString().slice(0, 10),
    paymentMethod: paymentMethod,
    referenceNumber: `REF${String(index + 1).padStart(8, "0")}`,
  };
});

// Export transactions so other files can use this data.
export default transactions;
