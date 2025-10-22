const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/expense_tracker", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true }, // (plain for now; later use bcrypt)
});

const User = mongoose.model("User", UserSchema);

const TransactionSchema = new mongoose.Schema({
  type: String,
  amount: Number,
  category: String,
  date: String,
  userId: mongoose.Schema.Types.ObjectId, // link to user
});

const Transaction = mongoose.model("Transaction", TransactionSchema);

app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

 
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: "⚠️ Username already exists" });
    }

    const newUser = new User({ username, password });
    await newUser.save();

    res.json({ message: "🎉 User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ error: "❌ Invalid username or password" });
    }

    res.json({ message: "✅ Login successful", userId: user._id });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


app.get("/transactions/:userId", async (req, res) => {
  const { userId } = req.params;
  const transactions = await Transaction.find({ userId });
  res.json(transactions);
});


app.post("/transactions", async (req, res) => {
  const newTransaction = new Transaction(req.body);
  await newTransaction.save();
  res.json({ message: "💾 Transaction saved!" });
});

app.listen(5000, () =>
  console.log("🚀 Server running on http://localhost:5000")
);
