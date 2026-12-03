import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const BADGE = {
  Completed: "done", Active: "done", Resolved: "done", Paid: "done", Success: "done",
  Pending: "pending", Open: "pending", Warning: "pending",
  Expired: "gone", Inactive: "gone", Cancelled: "gone",
  Redeemed: "voucher", Voucher: "voucher", Membership: "member",
};
const cell = (v) => (BADGE[v] ? <span className={`badge ${BADGE[v]}`}>{v}</span> : v);

function DataPage({ title, initial, statusCol }) {
  const columns = Object.keys(initial[0]);
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [form, setForm] = useState(null);
  const statuses = statusCol ? ["All", ...new Set(initial.map((r) => r[statusCol]))] : [];
  const shown = rows.filter(
    (r) =>
      (status === "All" || r[statusCol] === status) &&
      Object.values(r).join(" ").toLowerCase().includes(q.toLowerCase())
  );
  return (
    <section className="panel">
      <div className="panel-head">
        <h3>{title}</h3>
        <button className="btn" onClick={() => setForm(Object.fromEntries(columns.map((c) => [c, ""])))}>
          <Plus size={16} /> Add New
        </button>
      </div>
      <div className="toolbar">
        <input placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
        {statusCol && (
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>{columns.map((c) => <th key={c}>{c}</th>)}<th>Action</th></tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={i}>
                {columns.map((c) => <td key={c}>{cell(r[c])}</td>)}
                <td>
                  <button className="icon-btn del" onClick={() => setRows(rows.filter((x) => x !== r))}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={columns.length + 1}>Koi record nahi mila.</td></tr>}
          </tbody>
        </table>
      </div>
      {form && (
        <div className="modal-bg" onClick={() => setForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add New</h3>
            {columns.map((c) => (
              <label key={c}>{c}
                <input value={form[c]} onChange={(e) => setForm({ ...form, [c]: e.target.value })} />
              </label>
            ))}
            <div className="modal-actions">
              <button className="btn ghost" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn" onClick={() => { setRows([form, ...rows]); setForm(null); }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Reports() {
  const months = [["Jun", 18], ["Jul", 22], ["Aug", 19], ["Sep", 26], ["Oct", 24], ["Nov", 32]];
  return (
    <>
      <div className="stats">
        {[["Monthly Revenue", "₹32,400"], ["New Members", "428"], ["Renewals", "1,120"], ["Refunds", "₹4,200"]].map(([l, v]) => (
          <div className="stat" key={l}><div><span className="muted">{l}</span><strong>{v}</strong></div></div>
        ))}
      </div>
      <section className="panel">
        <div className="panel-head"><h3>Revenue (₹ in thousands)</h3></div>
        <div className="bars">
          {months.map(([m, v]) => (
            <div key={m} className="bar-col">
              <span>{v}K</span><div className="bar" style={{ height: v * 6 }} /><small className="muted">{m}</small>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Roles() {
  const perms = ["Members", "Orders", "Vouchers", "Reports", "Settings"];
  const [roles, setRoles] = useState({
    "Super Admin": [1, 1, 1, 1, 1], Manager: [1, 1, 1, 1, 0], Staff: [1, 1, 0, 0, 0],
  });
  const toggle = (r, i) => setRoles({ ...roles, [r]: roles[r].map((v, j) => (j === i ? +!v : v)) });
  return (
    <section className="panel">
      <div className="panel-head"><h3>User Roles & Permissions</h3></div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Role</th>{perms.map((p) => <th key={p}>{p}</th>)}</tr></thead>
          <tbody>
            {Object.entries(roles).map(([r, v]) => (
              <tr key={r}>
                <td><b>{r}</b></td>
                {v.map((on, i) => (
                  <td key={i}><input type="checkbox" checked={!!on} onChange={() => toggle(r, i)} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function SettingsPage() {
  const [s, setS] = useState({ name: "Spa-Admin", email: "admin@spa.com", phone: "9876543210", currency: "INR (₹)", notify: true });
  const [saved, setSaved] = useState(false);
  const set = (k, v) => { setS({ ...s, [k]: v }); setSaved(false); };
  return (
    <section className="panel settings">
      <div className="panel-head"><h3>Settings</h3></div>
      {[["name", "Business Name"], ["email", "Email"], ["phone", "Phone"], ["currency", "Currency"]].map(([k, l]) => (
        <label key={k}>{l}<input value={s[k]} onChange={(e) => set(k, e.target.value)} /></label>
      ))}
      <label className="row">
        <input type="checkbox" checked={s.notify} onChange={(e) => set("notify", e.target.checked)} /> Email notifications chalu rakhein
      </label>
      <button className="btn" onClick={() => setSaved(true)}>Save Changes</button>
      {saved && <span className="up" style={{ marginTop: 10 }}>✓ Settings save ho gayi</span>}
    </section>
  );
}

export const PAGES = {
  Members: <DataPage title="Members" statusCol="Status" initial={[
    { Name: "John Doe", Email: "john@mail.com", Phone: "9830012345", Plan: "Gold", Status: "Active" },
    { Name: "Priya Sen", Email: "priya@mail.com", Phone: "9830054321", Plan: "Silver", Status: "Active" },
    { Name: "Rahul Das", Email: "rahul@mail.com", Phone: "9830098765", Plan: "Platinum", Status: "Pending" },
    { Name: "Anita Roy", Email: "anita@mail.com", Phone: "9830011122", Plan: "Silver", Status: "Expired" },
  ]} />,
  Orders: <DataPage title="Orders" statusCol="Status" initial={[
    { "Order ID": "#MB12840", Member: "John Doe", Type: "Membership", Amount: "₹1,999", Status: "Completed", Date: "25 Nov 2026" },
    { "Order ID": "#MB12839", Member: "Priya Sen", Type: "Voucher", Amount: "₹500", Status: "Completed", Date: "25 Nov 2026" },
    { "Order ID": "#MB12838", Member: "Rahul Das", Type: "Membership", Amount: "₹2,999", Status: "Pending", Date: "24 Nov 2026" },
    { "Order ID": "#MB12837", Member: "Anita Roy", Type: "Voucher", Amount: "₹1,000", Status: "Cancelled", Date: "24 Nov 2026" },
  ]} />,
  Vouchers: <DataPage title="Vouchers" statusCol="Status" initial={[
    { Code: "SPA500", Value: "₹500", "Issued To": "Priya Sen", Expiry: "31 Dec 2026", Status: "Active" },
    { Code: "SPA1000", Value: "₹1,000", "Issued To": "Anita Roy", Expiry: "15 Dec 2026", Status: "Redeemed" },
    { Code: "WELCOME", Value: "₹250", "Issued To": "John Doe", Expiry: "01 Nov 2026", Status: "Expired" },
  ]} />,
  Enquiries: <DataPage title="Enquiries" statusCol="Status" initial={[
    { Name: "Amit Shah", Phone: "9830070707", Subject: "Gold plan details", Date: "26 Nov 2026", Status: "Open" },
    { Name: "Neha Gupta", Phone: "9830080808", Subject: "Couple package", Date: "25 Nov 2026", Status: "Resolved" },
    { Name: "Sourav Ghosh", Phone: "9830090909", Subject: "Refund query", Date: "24 Nov 2026", Status: "Open" },
  ]} />,
  "Offers & Pricing": <DataPage title="Offers & Pricing" statusCol="Status" initial={[
    { Plan: "Silver", Price: "₹999", Duration: "1 Month", Discount: "0%", Status: "Active" },
    { Plan: "Gold", Price: "₹1,999", Duration: "3 Months", Discount: "10%", Status: "Active" },
    { Plan: "Platinum", Price: "₹2,999", Duration: "6 Months", Discount: "15%", Status: "Active" },
    { Plan: "Festive Offer", Price: "₹1,499", Duration: "3 Months", Discount: "25%", Status: "Inactive" },
  ]} />,
  Reports: <Reports />,
  "User Roles": <Roles />,
  "Activity Logs": <DataPage title="Activity Logs" statusCol="Level" initial={[
    { Time: "26 Nov, 10:42", User: "Admin User", Action: "Created voucher SPA500", Level: "Success" },
    { Time: "26 Nov, 09:15", User: "Manager", Action: "Updated Gold plan price", Level: "Success" },
    { Time: "25 Nov, 18:30", User: "Staff", Action: "Failed login attempt", Level: "Warning" },
  ]} />,
  Settings: <SettingsPage />,
};