import React, { useEffect, useState } from "react";

export default function History() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiBase = process.env.REACT_APP_API_BASE || "http://localhost:8080/api";

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Not logged in");
        setLoading(false);
        return;
      }
      try {
        const resp = await fetch(`${apiBase}/transactions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!resp.ok) {
          const text = await resp.text();
          throw new Error(text || `HTTP ${resp.status}`);
        }
        const data = await resp.json();
        const list = Array.isArray(data) ? data : data.content ?? [];
        setTransactions(list);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [apiBase]);

  if (loading) return <div style={{ padding: 20 }}>Loading transactions…</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
      <h2>Past Transactions</h2>
      {transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #ddd" }}>
              <th style={{ padding: 8 }}>Date</th>
              <th style={{ padding: 8 }}>Description</th>
              <th style={{ padding: 8 }}>Category</th>
              <th style={{ padding: 8 }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t._id ?? t.id ?? `${t.date}-${t.amount}-${t.description}`} style={{ borderBottom: "1px solid #f7f7f7" }}>
                <td style={{ padding: 8 }}>{(t.date || t.createdAt || "").slice(0, 10)}</td>
                <td style={{ padding: 8 }}>{t.description || "-"}</td>
                <td style={{ padding: 8 }}>{t.category || "-"}</td>
                <td style={{ padding: 8 }}>{typeof t.amount === "number" ? `₹${t.amount}` : t.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
