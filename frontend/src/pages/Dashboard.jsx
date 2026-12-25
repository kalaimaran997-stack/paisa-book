
import { useCallback, useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../auth.jsx";
import Charts from "../components/Charts.jsx";
import TransactionForm from "../components/TransactionForm.jsx";
import TransactionList from "../components/TransactionList.jsx";

const inr = (n) =>
  Number(n).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export default function Dashboard() {
  const { username, logout } = useAuth();
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({ type: "", month: "", search: "" });

  const load = useCallback(async () => {
    const params = {};
    if (filters.type) params.type = filters.type;
    if (filters.search) params.search = filters.search;
    if (filters.month) {
      const [y, m] = filters.month.split("-");
      params.year = y;
      params.month = Number(m);
    }
    const [list, sum] = await Promise.all([
      api.get("/transactions/", { params }),
      api.get("/summary/", { params }),
    ]);
    setItems(list.data);
    setSummary(sum.data);
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (form) => {
    if (editing) {
      await api.put(`/transactions/${editing.id}/`, form);
      setEditing(null);
    } else {
      await api.post("/transactions/", form);
    }
    await load();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this entry?")) return;
    await api.delete(`/transactions/${id}/`);
    if (editing?.id === id) setEditing(null);
    await load();
  };

  const setFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="page">
      <header className="top">
        <h1>Paisa Book</h1>
        <div className="who">
          <span className="muted">Signed in as {username}</span>
          <button className="btn" onClick={logout}>Log out</button>
        </div>
      </header>

      <section className="cards">
        <div className="card income">
          <span>Income</span>
          <strong>{summary ? inr(summary.income) : "—"}</strong>
        </div>
        <div className="card expense">
          <span>Expenses</span>
          <strong>{summary ? inr(summary.expense) : "—"}</strong>
        </div>
        <div className={`card balance ${summary && summary.balance < 0 ? "neg" : ""}`}>
          <span>Balance</span>
          <strong>{summary ? inr(summary.balance) : "—"}</strong>
        </div>
      </section>

      <section className="filters">
        <input name="search" placeholder="Search by title" value={filters.search} onChange={setFilter} />
        <select name="type" value={filters.type} onChange={setFilter}>
          <option value="">All types</option>
          <option value="expense">Expenses</option>
          <option value="income">Income</option>
        </select>
        <input name="month" type="month" value={filters.month} onChange={setFilter} />
        <button className="btn" onClick={() => setFilters({ type: "", month: "", search: "" })}>
          Clear filters
        </button>
      </section>

      <Charts summary={summary} />

      <section className="grid">
        <TransactionForm editing={editing} onSave={save} onCancel={() => setEditing(null)} />
        <TransactionList items={items} onEdit={setEditing} onDelete={remove} />
      </section>
    </div>
  );
}