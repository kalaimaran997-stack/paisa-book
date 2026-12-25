const inr = (n) =>
  Number(n).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });

export default function TransactionList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="panel empty">
        <h2>No entries yet</h2>
        <p className="muted">Add your first expense or income using the form.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <h2>Entries</h2>
      <ul className="list">
        {items.map((t) => (
          <li key={t.id}>
            <div className="info">
              <strong>{t.title}</strong>
              <span className="muted">
                {t.category} · {new Date(t.date).toLocaleDateString("en-IN")}
                {t.note ? ` · ${t.note}` : ""}
              </span>
            </div>
            <span className={`amt ${t.type}`}>
              {t.type === "income" ? "+" : "−"}
              {inr(t.amount)}
            </span>
            <div className="actions">
              <button className="link" onClick={() => onEdit(t)}>Edit</button>
              <button className="link danger" onClick={() => onDelete(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}