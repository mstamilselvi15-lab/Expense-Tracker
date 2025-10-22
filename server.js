const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const net = require("net"); // used to detect free port

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection (clean + modern)
mongoose.connect("mongodb://127.0.0.1:27017/expense_tracker")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ Schema & Model
const transactionSchema = new mongoose.Schema({
  type: String,
  amount: Number,
  category: String,
  date: String,
});

const Transaction = mongoose.model("Transaction", transactionSchema);

// ✅ Routes
app.get("/transactions", async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

app.post("/transactions", async (req, res) => {
  try {
    const newTransaction = new Transaction(req.body);
    await newTransaction.save();
    res.json(newTransaction);
  } catch (error) {
    res.status(500).json({ error: "Failed to save transaction" });
  }
});

// ✅ Function to find a free port automatically
function findFreePort(startPort, callback) {
  const server = net.createServer();
  server.listen(startPort, () => {
    server.once("close", () => callback(startPort));
    server.close();
  });
  server.on("error", () => {
    findFreePort(startPort + 1, callback); // try next port if in use
  });
}

// ✅ Start server safely
const START_PORT = 5000;

findFreePort(START_PORT, (port) => {
  app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
  });
});
