import { useState } from "react";
import {
  LayoutDashboard, Users, ShoppingCart, Ticket, Search, Tag, BarChart3,
  ShieldCheck, ScrollText, Settings, Bell, Menu, Crown, ArrowUp, ArrowRight,
  Network, IndianRupee, Gift,
} from "lucide-react";
import { PAGES } from "./Pages.jsx";

const NAV = [
  ["Dashboard", LayoutDashboard], ["Members", Users], ["Orders", ShoppingCart],
  ["Vouchers", Ticket], ["Enquiries", Search], ["Offers & Pricing", Tag],
  ["Reports", BarChart3], ["User Roles", ShieldCheck], ["Activity Logs", ScrollText],
  ["Settings", Settings],
];

const STATS = [
  { label: "Total Members", value: "12,480", change: "+6.4%", icon: Users, color: "#6d4ee8" },
  { label: "Active Memberships", value: "9,320", change: "+5.2%", icon: Crown, color: "#f59e0b" },
  { label: "Voucher Orders", value: "3,145", change: "+8.1%", icon: Gift, color: "#22b573" },
  { label: "Total Revenue", value: "₹28,76,000", change: "+12.6%", icon: IndianRupee, color: "#2563eb" },
];

const ORDERS = [
  { id: "#MB12840", member: "John Doe", type: "Membership", amount: "₹1,999", status: "Completed", date: "25 Nov 2026" },
  { id: "#MB12839", member: "Priya Sen", type: "Voucher", amount: "₹500", status: "Completed", date: "25 Nov 2026" },
  { id: "#MB12838", member: "Rahul Das", type: "Membership", amount: "₹2,999", status: "Pending", date: "24 Nov 2026" },
  { id: "#MB12837", member: "Anita Roy", type: "Voucher", amount: "₹1,000", status: "Completed", date: "24 Nov 2026" },
  { id: "#MB12836", member: "Soumen Pal", type: "Membership", amount: "₹999", status: "Completed", date: "23 Nov 2026" },
];

const REVENUE = [0, 14000, 8000, 22500, 12500, 29000, 26000, 32400];
const X_LABELS = ["01 Nov", "05 Nov", "10 Nov", "15 Nov", "20 Nov", "25 Nov"];

function RevenueChart() {
  const W = 420, H = 300, L = 44, R = 16, T = 20, B = 40, MAX = 40000;
  const x = (i) => L + (i * (W - L - R)) / (REVENUE.length - 1);
  const y = (v) => T + (1 - v / MAX) * (H - T - B);
  const line = REVENUE.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const area = `${x(0)},${y(0)} ${line} ${x(REVENUE.length - 1)},${y(0)}`;
  const last = REVENUE.length - 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart">
      {[0, 10000, 20000, 30000, 40000].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#e5e7eb" />
          <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="10" fill="#555">{v / 1000}K</text>
        </g>
      ))}
      <polygon points={area} fill="#6d4ee8" opacity="0.15" />
      <polyline points={line} fill="none" stroke="#6d4ee8" strokeWidth="3" strokeLinejoin="round" />
      {REVENUE.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4" fill="#6d4ee8" />)}
      <rect x={x(last) - 62} y={y(REVENUE[last]) - 32} width="64" height="22" rx="4" fill="#6d4ee8" />
      <text x={x(last) - 30} y={y(REVENUE[last]) - 17} textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff">₹32,400</text>
      {X_LABELS.map((l, i) => (
        <text key={l} x={L + (i * (W - L - R)) / (X_LABELS.length - 1)} y={H - 12} textAnchor="middle" fontSize="10" fill="#555">{l}</text>
      ))}
    </svg>
  );
}

function Dashboard({ onGo }) {
  return (
    <>
      <div className="welcome">
        <div>
          <h2>Welcome Back, Admin 👋</h2>
          <p>Here's what's happening with your membership platform today.</p>
        </div>
        <div className="welcome-art"><div className="card-art"><Crown size={20} color="#fde68a" /></div></div>
      </div>

      <div className="stats">
        {STATS.map(({ label, value, change, icon: Icon, color }) => (
          <div className="stat" key={label}>
            <div className="stat-icon" style={{ background: color }}><Icon size={28} color="#fff" /></div>
            <div>
              <span className="muted">{label}</span>
              <strong>{value}</strong>
              <small className="up"><ArrowUp size={12} /> {change} this month</small>
            </div>
          </div>
        ))}
      </div>

      <div className="grid">
        <section className="panel">
          <div className="panel-head">
            <h3>Membership Orders <span className="recent">(Recent)</span></h3>
            <a href="#" className="link" onClick={(e) => { e.preventDefault(); onGo("Orders"); }}>
              View All <ArrowRight size={14} />
            </a>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Order ID</th><th>Member</th><th>Type</th><th>Amount</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {ORDERS.map((o) => (
                  <tr key={o.id}>
                    <td>{o.id}</td><td>{o.member}</td>
                    <td><span className={`badge ${o.type === "Voucher" ? "voucher" : "member"}`}>{o.type}</span></td>
                    <td>{o.amount}</td>
                    <td><span className={`badge ${o.status === "Completed" ? "done" : "pending"}`}>{o.status}</span></td>
                    <td>{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h3>Revenue Overview</h3>
            <select><option>This Month</option><option>Last Month</option><option>This Year</option></select>
          </div>
          <RevenueChart />
        </section>
      </div>
    </>
  );
}

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(true);
  return (
    <div className="layout">
      <aside className={`sidebar ${open ? "" : "closed"}`}>
        <div className="brand"><span className="logo"><Network size={20} /></span> Spa-Admin</div>
        <nav>
          {NAV.map(([name, Icon]) => (
            <button key={name} className={active === name ? "active" : ""} onClick={() => setActive(name)}>
              <Icon size={18} /> {name}
            </button>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header>
          <div className="left">
            <button className="icon-btn" onClick={() => setOpen(!open)}><Menu size={22} /></button>
            <h1>{active}</h1>
          </div>
          <div className="right">
            <button className="icon-btn bell"><Bell size={22} /><i /></button>
            <div className="avatar">A</div>
            <div><b>Admin User</b><br /><small className="muted">Super Admin</small></div>
          </div>
        </header>
        <main>
          {active === "Dashboard" ? <Dashboard onGo={setActive} /> : PAGES[active]}
        </main>
      </div>
    </div>
  );
}