import { useState } from "react";

const RESIDENCE_HALLS = [
  "Leavey 4", "Leavey 5", "Leavey 6",
  "O'Malley Apts", "McCarthy Hall", "Rains Hall",
  "McKay Hall", "Tenderich Hall", "Hannon Apts",
  "Whelan Hall", "Del Rey North", "Del Rey South",
  "Desmond Hall", "Rosecrans Hall", "Palm North",
  "Palm South", "Doheny Hall"
];

const ACADEMIC_BUILDINGS = [
  "Hannon Library", "Hilton Center for Business", "Xavier Hall",
  "St. Robert's Hall", "Von der Ahe Building", "Communication Arts",
  "Burns Fine Art Center", "Hogan Hall", "Seaver Science Hall",
  "Life Sciences Building", "Daum Hall", "Pereira Hall of Engineering",
  "Malone Student Center", "Foley Building", "Burns Recreation Center",
  "North Hall", "University Hall"
];

const OTHER_LOCATIONS = [
  "Lawton Plaza", "O'Malley Lawn", "Founders Pavilion",
  "Sunken Garden", "Sculpture Garden", "Gersten Pavilion"
];

const MENU_ITEMS = [
  { id: 1, name: "Jerk Chicken Bowl", desc: "Rice, plantains, scotch bonnet sauce", price: 12, emoji: "🍛", available: true, category: "Mains" },
  { id: 2, name: "Pasta Arrabiata", desc: "Penne, spicy tomato, fresh basil", price: 10, emoji: "🍝", available: true, category: "Mains" },
  { id: 3, name: "Avocado Toast Plate", desc: "Sourdough, poached egg, chili flakes", price: 9, emoji: "🥑", available: true, category: "Breakfast" },
  { id: 4, name: "Veggie Stir Fry", desc: "Seasonal veg, jasmine rice, soy ginger", price: 10, emoji: "🥢", available: false, category: "Mains" },
  { id: 5, name: "Banana Bread", desc: "Homemade, walnuts, honey drizzle", price: 5, emoji: "🍌", available: true, category: "Snacks" },
  { id: 6, name: "Lemonade", desc: "Fresh squeezed, mint, honey", price: 4, emoji: "🍋", available: true, category: "Drinks" },
];

const DELIVERY_FEE = 2;

export default function LionDash() {
  const [view, setView] = useState("menu");
  const [cart, setCart] = useState({});
  const [adminPin, setAdminPin] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [orders, setOrders] = useState([
    { id: "LD001", name: "Marcus T.", location: "Whelan Hall", room: "204", items: [{ name: "Jerk Chicken Bowl", qty: 2 }], total: 26, status: "pending", time: "12:42 PM" },
    { id: "LD002", name: "Sofia R.", location: "Rosecrans Hall", room: "110", items: [{ name: "Avocado Toast Plate", qty: 1 }, { name: "Lemonade", qty: 1 }], total: 15, status: "delivered", time: "11:20 AM" },
  ]);
  const [form, setForm] = useState({ name: "", location: "", room: "", phone: "", note: "" });
  const [menuItems, setMenuItems] = useState(MENU_ITEMS);
  const [filterCat, setFilterCat] = useState("All");
  const [locTab, setLocTab] = useState("Residence Halls");
  const [locSearch, setLocSearch] = useState("");

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = menuItems.find(i => i.id === Number(id));
    return sum + (item?.price || 0) * qty;
  }, 0);

  const addToCart = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart(c => {
    const next = { ...c };
    if (next[id] > 1) next[id]--;
    else delete next[id];
    return next;
  });

  const placeOrder = () => {
    const newOrder = {
      id: `LD${String(orders.length + 1).padStart(3, "0")}`,
      name: form.name, location: form.location, room: form.room,
      items: Object.entries(cart).map(([id, qty]) => ({
        name: menuItems.find(i => i.id === Number(id))?.name, qty
      })),
      total: cartTotal + DELIVERY_FEE, status: "pending",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      note: form.note,
    };
    setOrders(o => [newOrder, ...o]);
    setCart({});
    setForm({ name: "", location: "", room: "", phone: "", note: "" });
    setView("confirmation");
  };

  const updateStatus = (id, status) => setOrders(o => o.map(order => order.id === id ? { ...order, status } : order));
  const toggleAvailable = (id) => setMenuItems(m => m.map(item => item.id === id ? { ...item, available: !item.available } : item));

  const categories = ["All", ...new Set(MENU_ITEMS.map(i => i.category))];
  const filtered = menuItems.filter(i => filterCat === "All" || i.category === filterCat);

  const locationGroups = {
    "Residence Halls": RESIDENCE_HALLS,
    "Academic": ACADEMIC_BUILDINGS,
    "Other": OTHER_LOCATIONS,
  };

  const filteredLocations = locationGroups[locTab].filter(l =>
    l.toLowerCase().includes(locSearch.toLowerCase())
  );

  const statusColor = (s) => ({ pending: "#f59e0b", preparing: "#3b82f6", delivered: "#10b981", cancelled: "#ef4444" }[s] || "#888");
  const isCheckoutValid = form.name && form.location && form.phone;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: "#fafaf8", color: "#1a1a1a" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      <header style={{ background: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setView("menu")}>
            <span style={{ fontSize: 22 }}>🦁</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px" }}>LionDash</span>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setView("admin")} style={navBtn(view === "admin")}>Admin</button>
            {view !== "checkout" && cartCount > 0 && (
              <button onClick={() => setView("checkout")} style={{
                padding: "7px 14px", borderRadius: 8, background: "#c8a96e", border: "none",
                color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer"
              }}>🛒 {cartCount} · ${cartTotal}</button>
            )}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 700, margin: "0 auto", padding: "24px 20px" }}>

        {view === "menu" && (
          <>
            <div style={{ marginBottom: 24 }}>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Today's Menu</h1>
              <p style={{ color: "#888", fontSize: 14, margin: 0 }}>Homemade. Delivered anywhere on campus. 🏠</p>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setFilterCat(cat)} style={{
                  padding: "5px 14px", borderRadius: 20, border: "1px solid #e5e5e5",
                  background: filterCat === cat ? "#1a1a1a" : "#fff",
                  color: filterCat === cat ? "#fff" : "#555",
                  fontSize: 13, cursor: "pointer", fontWeight: 500, transition: "all 0.15s"
                }}>{cat}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map(item => (
                <div key={item.id} style={{
                  background: "#fff", borderRadius: 14, padding: "16px 20px", border: "1px solid #eee",
                  display: "flex", alignItems: "center", gap: 14, opacity: item.available ? 1 : 0.45
                }}>
                  <span style={{ fontSize: 30 }}>{item.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{item.name}</div>
                    <div style={{ color: "#999", fontSize: 13, marginTop: 1 }}>{item.desc}</div>
                    <div style={{ fontSize: 13, color: "#c8a96e", fontWeight: 600, marginTop: 3 }}>${item.price}</div>
                  </div>
                  {item.available ? (
                    cart[item.id] ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <button onClick={() => removeFromCart(item.id)} style={circBtn("#f0f0f0", "#1a1a1a")}>−</button>
                        <span style={{ fontWeight: 700, minWidth: 18, textAlign: "center" }}>{cart[item.id]}</span>
                        <button onClick={() => addToCart(item.id)} style={circBtn("#1a1a1a", "#fff")}>+</button>
                      </div>
                    ) : (
                      <button onClick={() => addToCart(item.id)} style={circBtn("#1a1a1a", "#fff")}>+</button>
                    )
                  ) : (
                    <span style={{ fontSize: 12, color: "#bbb", fontWeight: 500 }}>Sold out</span>
                  )}
                </div>
              ))}
            </div>
            {cartCount > 0 && (
              <button onClick={() => setView("checkout")} style={{
                width: "100%", marginTop: 20, padding: 14, borderRadius: 12,
                background: "#1a1a1a", color: "#fff", fontSize: 15, fontWeight: 600, border: "none", cursor: "pointer"
              }}>Checkout · ${cartTotal + DELIVERY_FEE} (incl. ${DELIVERY_FEE} delivery)</button>
            )}
          </>
        )}

        {view === "checkout" && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <button onClick={() => setView("menu")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, padding: 0 }}>←</button>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, margin: 0 }}>Your Order</h1>
            </div>

            <div style={card}>
              {Object.entries(cart).map(([id, qty]) => {
                const item = menuItems.find(i => i.id === Number(id));
                return (
                  <div key={id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #f5f5f5" }}>
                    <span style={{ fontSize: 14 }}>{item?.emoji} {item?.name} × {qty}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>${(item?.price || 0) * qty}</span>
                      <div style={{ display: "flex", gap: 5 }}>
                        <button onClick={() => removeFromCart(Number(id))} style={circBtn("#f0f0f0", "#1a1a1a", true)}>−</button>
                        <button onClick={() => addToCart(Number(id))} style={circBtn("#1a1a1a", "#fff", true)}>+</button>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 4px", color: "#999", fontSize: 13 }}>
                <span>Delivery fee</span><span>${DELIVERY_FEE}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16, paddingTop: 8, borderTop: "1px solid #eee" }}>
                <span>Total</span><span>${cartTotal + DELIVERY_FEE}</span>
              </div>
            </div>

            <div style={{ ...card, marginTop: 14 }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 600 }}>Your Info</h3>
              {[{ label: "Name", key: "name", placeholder: "Your name" }, { label: "Phone", key: "phone", placeholder: "For delivery updates" }].map(({ label, key, placeholder }) => (
                <div key={key} style={{ marginBottom: 12 }}>
                  <label style={labelStyle}>{label}</label>
                  <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={placeholder} style={inputStyle} />
                </div>
              ))}
            </div>

            <div style={{ ...card, marginTop: 14 }}>
              <h3 style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 600 }}>Delivery Location</h3>

              {form.location ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", background: "#f0fdf4", borderRadius: 8, border: "1px solid #bbf7d0", marginBottom: 12 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#16a34a" }}>📍 {form.location}</span>
                  <button onClick={() => setForm(f => ({ ...f, location: "", room: "" }))} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#888", fontSize: 12 }}>Change</button>
                </div>
              ) : (
                <>
                  <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                    {Object.keys(locationGroups).map(tab => (
                      <button key={tab} onClick={() => { setLocTab(tab); setLocSearch(""); }} style={{
                        padding: "5px 11px", borderRadius: 20, border: "1px solid #e5e5e5", fontSize: 12,
                        background: locTab === tab ? "#1a1a1a" : "#fff",
                        color: locTab === tab ? "#fff" : "#666",
                        cursor: "pointer", fontWeight: 500
                      }}>{tab}</button>
                    ))}
                  </div>
                  <input value={locSearch} onChange={e => setLocSearch(e.target.value)}
                    placeholder={`Search ${locTab.toLowerCase()}...`} style={{ ...inputStyle, marginBottom: 10 }} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, maxHeight: 200, overflowY: "auto" }}>
                    {filteredLocations.map(loc => (
                      <button key={loc} onClick={() => setForm(f => ({ ...f, location: loc }))} style={{
                        padding: "9px 12px", borderRadius: 9, border: "1px solid #e5e5e5",
                        background: "#fafaf8", fontSize: 13, cursor: "pointer",
                        textAlign: "left", fontWeight: 500, color: "#1a1a1a", fontFamily: "'DM Sans', sans-serif"
                      }}>{loc}</button>
                    ))}
                  </div>
                </>
              )}

              {form.location && RESIDENCE_HALLS.includes(form.location) && (
                <div style={{ marginTop: 12 }}>
                  <label style={labelStyle}>Room number</label>
                  <input value={form.room} onChange={e => setForm(f => ({ ...f, room: e.target.value }))} placeholder="e.g. 204" style={inputStyle} />
                </div>
              )}

              <div style={{ marginTop: 12 }}>
                <label style={labelStyle}>Note (optional)</label>
                <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                  placeholder="Allergies, where to meet, special requests..."
                  rows={2} style={{ ...inputStyle, resize: "none" }} />
              </div>
            </div>

            <div style={{ background: "#fffbf0", border: "1px solid #f5e6c0", borderRadius: 12, padding: "12px 16px", margin: "14px 0", fontSize: 13, color: "#8a6a20" }}>
              💛 Pay via Venmo <strong>@liondash</strong> after placing your order
            </div>

            <button onClick={placeOrder} disabled={!isCheckoutValid} style={{
              width: "100%", padding: 14, borderRadius: 12,
              background: isCheckoutValid ? "#1a1a1a" : "#d0d0d0",
              color: "#fff", fontSize: 15, fontWeight: 600, border: "none",
              cursor: isCheckoutValid ? "pointer" : "not-allowed"
            }}>Place Order</button>
          </>
        )}

        {view === "confirmation" && (
          <div style={{ textAlign: "center", paddingTop: 60 }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🦁</div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Order placed!</h1>
            <p style={{ color: "#888", fontSize: 15, marginBottom: 6 }}>Your food is on its way.</p>
            <p style={{ color: "#c8a96e", fontSize: 14, fontWeight: 600, marginBottom: 32 }}>Send payment to Venmo @liondash ✌️</p>
            <button onClick={() => setView("menu")} style={{
              padding: "12px 28px", borderRadius: 10, background: "#1a1a1a", color: "#fff",
              fontSize: 14, fontWeight: 600, border: "none", cursor: "pointer"
            }}>Back to Menu</button>
          </div>
        )}

        {view === "admin" && (
          <>
            {!adminUnlocked ? (
              <div style={{ maxWidth: 300, margin: "60px auto", textAlign: "center" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>🔒</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 20 }}>Admin Access</h2>
                <input type="password" placeholder="Enter PIN" value={adminPin}
                  onChange={e => setAdminPin(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && adminPin === "1234" && setAdminUnlocked(true)}
                  style={{ ...inputStyle, textAlign: "center", fontSize: 18, letterSpacing: 6, marginBottom: 12 }} />
                <button onClick={() => adminPin === "1234" && setAdminUnlocked(true)} style={{
                  width: "100%", padding: 12, borderRadius: 10, background: "#1a1a1a",
                  color: "#fff", border: "none", fontWeight: 600, cursor: "pointer", fontSize: 14
                }}>Unlock</button>
                <p style={{ color: "#ccc", fontSize: 12, marginTop: 10 }}>Default PIN: 1234</p>
              </div>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, margin: 0 }}>Dashboard</h1>
                  <button onClick={() => setAdminUnlocked(false)} style={navBtn(false)}>Lock</button>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
                  {[
                    { label: "Total Orders", val: orders.length },
                    { label: "Pending", val: orders.filter(o => o.status === "pending").length },
                    { label: "Revenue", val: `$${orders.filter(o => o.status !== "cancelled").reduce((s, o) => s + o.total, 0)}` }
                  ].map(({ label, val }) => (
                    <div key={label} style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", border: "1px solid #eee", textAlign: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: 22 }}>{val}</div>
                      <div style={{ color: "#999", fontSize: 12, marginTop: 2 }}>{label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ ...card, marginBottom: 20 }}>
                  <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 600, color: "#888", textTransform: "uppercase", letterSpacing: "0.06em" }}>Menu</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {menuItems.map(item => (
                      <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 14 }}>{item.emoji} {item.name} <span style={{ color: "#bbb", fontSize: 12 }}>${item.price}</span></span>
                        <button onClick={() => toggleAvailable(item.id)} style={{
                          padding: "4px 12px", borderRadius: 20, border: "none", cursor: "pointer",
                          background: item.available ? "#dcfce7" : "#fee2e2",
                          color: item.available ? "#16a34a" : "#dc2626",
                          fontSize: 12, fontWeight: 600
                        }}>{item.available ? "Available" : "Sold out"}</button>
                      </div>
                    ))}
                  </div>
                </div>

                <h3 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: "#888", textTransform: "uppercase", letterSpacing: "0.06em" }}>Orders</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {orders.map(order => (
                    <div key={order.id} style={card}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div>
                          <span style={{ fontWeight: 700, fontSize: 14 }}>{order.name}</span>
                          <span style={{ color: "#ccc", fontSize: 12, marginLeft: 8 }}>{order.id}</span>
                          <div style={{ color: "#777", fontSize: 13, marginTop: 3 }}>
                            📍 {order.location}{order.room ? ` · Room ${order.room}` : ""}
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontWeight: 700, fontSize: 15 }}>${order.total}</div>
                          <div style={{ color: "#bbb", fontSize: 12 }}>{order.time}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 13, color: "#777", marginBottom: order.note ? 6 : 10 }}>
                        {order.items.map(i => `${i.name} ×${i.qty}`).join(" · ")}
                      </div>
                      {order.note && <div style={{ fontSize: 12, color: "#999", marginBottom: 10, fontStyle: "italic" }}>"{order.note}"</div>}
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {["pending", "preparing", "delivered", "cancelled"].map(s => (
                          <button key={s} onClick={() => updateStatus(order.id, s)} style={{
                            padding: "4px 12px", borderRadius: 20, border: "none", cursor: "pointer",
                            background: order.status === s ? statusColor(s) : "#f0f0f0",
                            color: order.status === s ? "#fff" : "#888",
                            fontSize: 12, fontWeight: 500, textTransform: "capitalize"
                          }}>{s}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

const card = { background: "#fff", borderRadius: 14, padding: "18px 20px", border: "1px solid #eee" };
const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #e5e5e5", fontSize: 14, boxSizing: "border-box", outline: "none", fontFamily: "'DM Sans', sans-serif" };
const labelStyle = { fontSize: 12, fontWeight: 600, color: "#666", display: "block", marginBottom: 5 };

function circBtn(bg, color, small = false) {
  return { width: small ? 26 : 32, height: small ? 26 : 32, borderRadius: 8, border: "none", background: bg, color, fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" };
}

function navBtn(active) {
  return { padding: "6px 14px", borderRadius: 8, border: "1px solid #e5e5e5", background: active ? "#1a1a1a" : "#fff", color: active ? "#fff" : "#666", fontSize: 13, fontWeight: 500, cursor: "pointer" };
}
