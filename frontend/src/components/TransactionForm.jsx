import { useEffect, useState } from "react";

export const CATEGORIES = {
  expense: ["Food", "Rent", "Travel", "Shopping", "Bills", "Health", "Education", "Other"],
  income: ["Salary", "Freelance", "Gift", "Other"],
};

const today = () => new Date().toISOString().slice(0, 10);
const empty = { title: "", amount: "", type: "expense", category: "Food", date: today(), note: "" };

export default function TransactionForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(editing ? { ...editing } : empty);
    setError("");
  }, [editing]);

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === "type") {
      setForm({ ...form, type: value, category: CATEGORIES[value][0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await onSave(form);
      if (!editing) setForm(empty);
    } catch (err) {
      const data = err.response?.data;
      const first = data && Object.values(data)[0];
      setError(Array.isArray(first) ? first[0] : "Could not save. Check the fields and try again.");
    }
  };

  return (
    <form className="panel form" onSubmit={onSubmit}>
      <h2>{editing ? "Edit entry" : "Add entry"}</h2>
      {error && <div className="alert">{error}</div>}

      <div className="seg">
        {["expense", "income"].map((t) => (
          <label key={t} className={form.type === t ? `active ${t}` : ""}>
            <input type="radio" name="type" value={t} checked={form.type === t} onChange={onChange} />
            {t === "expense" ? "Expense" : "Income"}
          </label>
        ))}
      </div>

      <label>Title</label>
      <input name="title" value={form.title} onChange={onChange} placeholder="e.g. Groceries" required />

      <div className="row">
        <div>
          <label>Amount (₹)</label>
          <input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={onChange} required />
        </div>
        <div>
          <label>Date</label>
          <input name="date" type="date" value={form.date} onChange={onChange} required />
        </div>
      </div>

      <label>Category</label>
      <select name="category" value={form.category} onChange={onChange}>
        {CATEGORIES[form.type].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <label>Note (optional)</label>
      <input name="note" value={form.note} onChange={onChange} />

      <div className="row">
        <button className="btn primary">{editing ? "Save changes" : "Add entry"}</button>
        {editing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}