import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");

  const addExpense = () => {
    if (!title || !amount || !category) return;
    setExpenses([...expenses, { id: Date.now(), title, amount: +amount, category }]);
    setTitle(""); setAmount(""); setCategory("");
  };

  const filtered = filter === "All" ? expenses : expenses.filter(e => e.category === filter);
  const total = filtered.reduce((s, e) => s + e.amount, 0);

  return (
    <div style={{ padding: 20 }}>
      <h2>Expense Tracker</h2>

      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <button onClick={addExpense}>Add</button>

      <br /><br />

      <select onChange={e => setFilter(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
      </select>

      <h3>Total: ₹{total}</h3>

      <ul>
        {filtered.map(e => (
          <li key={e.id}>
            {e.title} ₹{e.amount} ({e.category})
            <button onClick={() => setExpenses(expenses.filter(x => x.id !== e.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
