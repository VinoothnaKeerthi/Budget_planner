import { useState } from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";

export default function Dashboard() {
  const fakeUser = {
    name: "Ujwala",
    role: "user",
    token: "fake-jwt-123",
  };

  const [income, setIncome] = useState(50000);
  const [expenses, setExpenses] = useState([
    { id: 1, category: "Food", amount: 2000, description: "Lunch" },
    { id: 2, category: "Rent", amount: 15000, description: "Monthly rent" },
    { id: 3, category: "Travel", amount: 1000, description: "Cab" },
  ]);

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState(null);
  const [showChart, setShowChart] = useState(false);

  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
  const balance = income - totalExpenses;

  const addExpense = () => {
    if (!category || !amount) return alert("Enter category & amount");
    const newExp = {
      id: Date.now(),
      category,
      amount: Number(amount),
      description,
    };
    setExpenses([newExp, ...expenses]);
    setCategory("");
    setAmount("");
    setDescription("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const startEdit = (exp) => setEditing({ ...exp });

  const saveEdit = () => {
    setExpenses(expenses.map((e) => (e.id === editing.id ? editing : e)));
    setEditing(null);
  };

  const chartData = {
    labels: expenses.map((e) => e.category),
    datasets: [
      {
        data: expenses.map((e) => e.amount),
        backgroundColor: [
          "#FF6B6B",
          "#4ECDC4",
          "#FFD93D",
          "#1A535C",
          "#FF9F1C",
          "#9B5DE5",
        ],
        hoverOffset: 8,
      },
    ],
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        color: "#fff",
        fontFamily: "Poppins",
      }}
    >
      {/* Top Bar with Logout */}
<div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    padding: "10px 20px",
  }}
>
  <button
    onClick={() => {
      localStorage.removeItem("token"); // remove jwt
      window.location.href = "/";       // go to welcome page
    }}
    style={{
      background: "#ff4d4d",
      color: "white",
      border: "none",
      padding: "10px 18px",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
      boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
      transition: "0.2s",
    }}
    onMouseOver={(e) => (e.target.style.background = "#e60000")}
    onMouseOut={(e) => (e.target.style.background = "#ff4d4d")}
  >
    Logout
  </button>
</div>

      <h1 style={{ textAlign: "center", fontSize: "2.8rem", marginBottom: "1rem" }}>
        💰 Dashboard
      </h1>

      <p style={{ textAlign: "center" }}>
        Logged in as: <b>{fakeUser.name}</b> | Role: {fakeUser.role}
      </p>

      <div
        style={{
          maxWidth: "900px",
          margin: "30px auto",
          background: "#ffffff22",
          padding: "20px",
          borderRadius: "15px",
        }}
      >
        {/* Income */}
        <h2>Enter Income</h2>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          style={{
            width: "200px",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            marginTop: "10px",
          }}
        />

        {/* Add Expense */}
        <h2 style={{ marginTop: "30px" }}>Add Expense</h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
            }}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              width: "120px",
              padding: "10px",
              borderRadius: "8px",
              border: "none",
            }}
          />
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              flex: 2,
              padding: "10px",
              borderRadius: "8px",
              border: "none",
            }}
          />
          <button
            onClick={addExpense}
            style={{
              padding: "10px 20px",
              background: "#FF9F1C",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ➕ Add
          </button>
        </div>

        {/* Summary Cards */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "30px",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "#4ECDC4",
              padding: "20px",
              borderRadius: "12px",
              flex: "1",
              textAlign: "center",
              minWidth: "200px",
            }}
          >
            <h3>Total Income</h3>
            <p style={{ fontSize: "1.4rem", fontWeight: "bold" }}>₹{income}</p>
          </div>

          <div
            style={{
              background: "#FF6B6B",
              padding: "20px",
              borderRadius: "12px",
              flex: "1",
              textAlign: "center",
              minWidth: "200px",
            }}
          >
            <h3>Total Expenses</h3>
            <p style={{ fontSize: "1.4rem", fontWeight: "bold" }}>₹{totalExpenses}</p>
          </div>

          <div
            style={{
              background: "#FFD93D",
              padding: "20px",
              borderRadius: "12px",
              flex: "1",
              textAlign: "center",
              minWidth: "200px",
            }}
          >
            <h3>Balance</h3>
            <p style={{ fontSize: "1.4rem", fontWeight: "bold" }}>₹{balance}</p>
          </div>
        </div>

        {/* Expenses List */}
        <h2 style={{ marginTop: "30px" }}>Expenses</h2>
        {expenses.map((exp) =>
          editing && editing.id === exp.id ? (
            <div
              key={exp.id}
              style={{
                display: "flex",
                gap: "10px",
                background: "#ffffff33",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            >
              <input
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                style={{ padding: "6px", borderRadius: "6px", flex: 1 }}
              />
              <input
                type="number"
                value={editing.amount}
                onChange={(e) => setEditing({ ...editing, amount: Number(e.target.value) })}
                style={{ padding: "6px", borderRadius: "6px", width: "100px" }}
              />
              <input
                value={editing.description}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
                style={{ padding: "6px", borderRadius: "6px", flex: 2 }}
              />
              <button onClick={saveEdit} style={{ background: "lightgreen", padding: "6px 10px", borderRadius: "6px" }}>
                Save
              </button>
              <button onClick={() => setEditing(null)} style={{ background: "gray", padding: "6px 10px", borderRadius: "6px" }}>
                Cancel
              </button>
            </div>
          ) : (
            <div
              key={exp.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                background: "#ffffff33",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            >
              <div>
                <b>{exp.category}</b> - ₹{exp.amount} ({exp.description})
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => startEdit(exp)} style={{ background: "#4ECDC4", padding: "6px 10px", borderRadius: "6px" }}>
                  Edit
                </button>
                <button onClick={() => deleteExpense(exp.id)} style={{ background: "#FF6B6B", padding: "6px 10px", borderRadius: "6px" }}>
                  Delete
                </button>
              </div>
            </div>
          )
        )}

        <button
          onClick={() => setShowChart(!showChart)}
          style={{
            marginTop: "30px",
            padding: "12px 20px",
            background: "#36A2EB",
            color: "#fff",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {showChart ? "Hide Chart" : "Show Pie Chart"}
        </button>

        {showChart && (
          <div style={{ width: "500px", margin: "40px auto" }}>
            <Pie data={chartData} />
          </div>
        )}
      </div>
    </div>
  );
}
