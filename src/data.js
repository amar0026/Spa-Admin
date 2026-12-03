const R = (s) => () => (s = (s * 9301 + 49297) % 233280) / 233280;
const r = R(7);
const pick = (a) => a[Math.floor(r() * a.length)];
const FIRST = ["Aarav", "Priya", "Rahul", "Anita", "Soumen", "Neha", "Amit", "Sourav", "Riya", "Kunal", "Pooja", "Vikram", "Sneha", "Arjun", "Meera"];
const LAST = ["Sharma", "Sen", "Das", "Roy", "Pal", "Gupta", "Shah", "Ghosh", "Banerjee", "Mehta", "Nair", "Singh", "Iyer", "Reddy", "Joshi"];
const name = (i) => `${FIRST[i % 15]} ${LAST[(i * 4 + Math.floor(i / 15)) % 15]}`;
const phone = () => "98" + String(Math.floor(r() * 1e8)).padStart(8, "0");
const day = (i, div = 2) => String(Math.max(1, 30 - Math.floor(i / div))).padStart(2, "0");
const fmt = (n) => "₹" + n.toLocaleString("en-IN");
export const PLANS = { Silver: 999, Gold: 1999, Platinum: 2999, Diamond: 4999 };

export const MEMBERS = Array.from({ length: 48 }, (_, i) => {
  const n = name(i);
  return {
    Name: n,
    Email: n.toLowerCase().replace(" ", ".") + "@mail.com",
    Phone: phone(),
    Plan: pick(Object.keys(PLANS)),
    Joined: `${day(i, 2)} Oct 2026`,
    Status: pick(["Active", "Active", "Active", "Active", "Pending", "Expired"]),
  };
});

export const ORDERS = Array.from({ length: 60 }, (_, i) => {
  const type = pick(["Membership", "Membership", "Voucher"]);
  const amt = type === "Membership" ? PLANS[pick(Object.keys(PLANS))] : pick([500, 1000, 2000]);
  return {
    "Order ID": "#MB" + (12900 - i),
    Member: name(i + 3),
    Type: type,
    Amount: fmt(amt),
    Status: pick(["Completed", "Completed", "Completed", "Completed", "Pending", "Cancelled"]),
    Date: `${day(i)} Nov 2026`,
  };
});

export const VOUCHERS = Array.from({ length: 32 }, (_, i) => {
  const v = pick([250, 500, 1000, 2000]);
  return {
    Code: `SPA${v}-${100 + i}`,
    Value: fmt(v),
    "Issued To": name(i + 5),
    Expiry: `${String(1 + (i % 28)).padStart(2, "0")} Dec 2026`,
    Status: pick(["Active", "Active", "Redeemed", "Expired"]),
  };
});

const SUBJ = ["Gold plan details", "Couple package", "Refund query", "Membership renewal", "Corporate booking", "Gift voucher offer", "Timing & slots", "Therapist availability"];
export const ENQUIRIES = Array.from({ length: 28 }, (_, i) => ({
  Name: name(i + 9),
  Phone: phone(),
  Subject: pick(SUBJ),
  Date: `${day(i, 1)} Nov 2026`,
  Status: pick(["Open", "Open", "Resolved"]),
}));

export const OFFERS = [
  { Plan: "Silver", Price: "₹999", Duration: "1 Month", Discount: "0%", Members: "1,820", Status: "Active" },
  { Plan: "Gold", Price: "₹1,999", Duration: "3 Months", Discount: "10%", Members: "3,410", Status: "Active" },
  { Plan: "Platinum", Price: "₹2,999", Duration: "6 Months", Discount: "15%", Members: "2,760", Status: "Active" },
  { Plan: "Diamond", Price: "₹4,999", Duration: "12 Months", Discount: "20%", Members: "1,330", Status: "Active" },
  { Plan: "Festive Offer", Price: "₹1,499", Duration: "3 Months", Discount: "25%", Members: "640", Status: "Inactive" },
  { Plan: "Couple Special", Price: "₹3,499", Duration: "6 Months", Discount: "18%", Members: "520", Status: "Active" },
];

const ACT = ["Created voucher", "Updated Gold plan price", "Deleted enquiry", "Exported members list", "Approved refund", "Changed user role", "Added new member", "Failed login attempt", "Updated settings", "Sent renewal reminder"];
export const LOGS = Array.from({ length: 40 }, (_, i) => {
  const a = pick(ACT);
  return {
    Time: `${day(i, 1.5)} Nov, ${String(9 + (i % 10)).padStart(2, "0")}:${String((i * 7) % 60).padStart(2, "0")}`,
    User: pick(["Admin User", "Manager", "Staff", "Receptionist"]),
    Action: a,
    Level: a.startsWith("Failed") ? "Warning" : "Success",
  };
});