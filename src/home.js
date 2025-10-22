import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function Home() {
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = () => {
    axios.get("http://localhost:5000/transactions")
      .then(res => setTransactions(res.data))
      .catch(err => console.error(err));
  };

  const addTransaction = () => {
    if (!type || !amount || !category || !date) {
      alert("Please fill all fields!");
      return;
    }

    const newTransaction = {
      type,
      amount: parseFloat(amount),
      category,
      date
    };

    axios.post("http://localhost:5000/transactions", newTransaction)
      .then(res => {
        setTransactions([...transactions, res.data]);
        setType("");
        setAmount("");
        setCategory("");
        setDate("");
      })
      .catch(err => console.error(err));
  };

  const deleteTransaction = (id) => {
    axios.delete(`http://localhost:5000/transactions/${id}`)
      .then(() => {
        setTransactions(transactions.filter(t => t._id !== id));
      })
      .catch(err => console.error(err));
  };

  const income = transactions
    .filter(t => t.type?.trim().toLowerCase() === "income")
    .reduce((a, t) => a + Number(t.amount), 0);

  const expenses = transactions
    .filter(t => t.type?.trim().toLowerCase() === "expense")
    .reduce((a, t) => a + Number(t.amount), 0);

  const balance = income - expenses;

  return (
    <div className="app-container">
     
      <br />
      <img
        src="https://sdmntprwestus3.oaiusercontent.com/files/00000000-6644-61fd-a764-68469a1d8a7e/raw?se=2025-10-22T04%3A58%3A37Z&sp=r&sv=2024-08-04&sr=b&scid=71834a31-0661-4aee-8d62-f9a94a9c5798&skoid=f8b66c09-1aa0-4801-9884-173c5cef2b8c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-10-21T23%3A48%3A27Z&ske=2025-10-22T23%3A48%3A27Z&sks=b&skv=2024-08-04&sig=heW83rC4EeFCTy0jtEDgpbJKYhDq0hAlnybHS0cuEy4%3D"
        alt="Profile Photo"
        className="profile-photo"
      />
      <br />

      <h1>Expense Tracker</h1>

      <div className="input-section">
        <input type="text" placeholder="Type (Income/Expense)" value={type} onChange={e => setType(e.target.value)} />
        <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <input type="text" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <button onClick={addTransaction}>Add</button>
      </div>

      <h3>Summary</h3>
      <p>Total Transactions: {transactions.length}</p>
      <p>Income: ₹{income}</p>
      <p>Expenses: ₹{expenses}</p>
      <p>Balance: ₹{balance}</p>

      <h3>History</h3>
      <ul>
        {transactions.map(t => (
          <li key={t._id}>
            {t.date} - <strong>{t.type}</strong>: ₹{t.amount} ({t.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
