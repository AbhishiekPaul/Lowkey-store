"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { products, Product, Shape } from "@/lib/products";
import ScrollPanSection from "./components/ScrollPanSection";


const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const cats = ["All", "Skincare", "Hair", "Wellness"] as const;

function Art({ shape, tint }: { shape: Shape; tint: string }) {
  const cap = "#47060f";
  return (
    <svg viewBox="0 0 100 150" aria-hidden="true">
      {shape === "bottle" && (<><rect x="38" y="8" width="24" height="22" rx="4" fill={cap} /><rect x="22" y="28" width="56" height="112" rx="14" fill={tint} /><rect x="30" y="60" width="40" height="42" rx="4" fill="#fbe9d0" opacity=".8" /></>)}
      {shape === "tube" && (<><rect x="30" y="6" width="40" height="18" rx="4" fill={cap} /><path d="M24 24h52l-6 112H30z" fill={tint} /><rect x="34" y="64" width="32" height="38" rx="3" fill="#fbe9d0" opacity=".8" /></>)}
      {shape === "jar" && (<><rect x="14" y="58" width="72" height="22" rx="6" fill={cap} /><rect x="18" y="78" width="64" height="58" rx="12" fill={tint} /><rect x="30" y="92" width="40" height="28" rx="3" fill="#fbe9d0" opacity=".8" /></>)}
      {shape === "dropper" && (<><ellipse cx="50" cy="18" rx="12" ry="14" fill={cap} /><rect x="38" y="30" width="24" height="12" fill="#e6b872" /><rect x="22" y="42" width="56" height="98" rx="12" fill={tint} /><rect x="30" y="70" width="40" height="36" rx="3" fill="#fbe9d0" opacity=".8" /></>)}
    </svg>
  );
}

export default function Home() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try { const s = localStorage.getItem("lowkey-cart"); if (s) setCart(JSON.parse(s)); } catch { }
  }, []);
  useEffect(() => {
    try { localStorage.setItem("lowkey-cart", JSON.stringify(cart)); } catch { }
  }, [cart]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = (p: Product) => { setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 })); setToast(`${p.name} added to cart`); };
  const change = (id: number, d: number) =>
    setCart((c) => { const n = (c[id] || 0) + d; const { [id]: _, ...rest } = c; return n > 0 ? { ...rest, [id]: n } : rest; });

  const lines = products.filter((p) => cart[p.id]);
  const count = lines.reduce((s, p) => s + cart[p.id], 0);
  const total = lines.reduce((s, p) => s + cart[p.id] * p.price, 0);
  const shown = products.filter((p) => cat === "All" || p.category === cat);

  return (
    <>
      <div className="wrap">
        <header className="nav">
          <Image className="logoimg" src="/logo.png" alt="Lowkey" width={190} height={70} priority />
          <button className="cartbtn" onClick={() => setOpen(true)}>Cart ({count})</button>
        </header>

        <section className="hero">
          <div >
            <h1 >Care that works quietly.</h1>
            <p>Skincare and wellness essentials made for everyday routines. Simple formulas, no noise.</p>
            <a className="btn" href="#shop">Shop products</a>
          </div>
          <div className="heroart" aria-hidden="true">
            <Art shape="tube" tint="#e8c9a0" /><Art shape="dropper" tint="#f2b45a" /><Art shape="jar" tint="#d9e3dc" />
          </div>
        </section>

        <section id="shop">
          <h2>Shop</h2>
          <div className="filters">
            {cats.map((c) => (
              <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="grid">
            {shown.map((p) => (
              <article className="card" key={p.id}>
                <div className="art">
                  {p.image
                    ? <Image src={p.image} alt={p.name} width={200} height={200} />
                    : <Art shape={p.shape} tint={p.tint} />}
                </div>
                <div className="info">
                  <h3>{p.name}</h3>
                  <small>{p.note}</small>
                  <div className="row">
                    <span className="price">{inr(p.price)}</span>
                    <button className="add" onClick={() => add(p)}>Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
        <ScrollPanSection src="/download.jpg">
  <h6 className="text-center text-4xl font-bold text-white">
    © 2026 Lowkey. Demo store, no real payments.
  </h6>
</ScrollPanSection>

<footer className="siteFooter">
  <div className="wrap">
    <div className="perks">
      <div className="perk"><span>🚚</span><div><b>Fast delivery</b><small>Across India</small></div></div>
      <div className="perk"><span>🔄</span><div><b>Easy returns</b><small>7-day hassle-free</small></div></div>
      <div className="perk"><span>🔒</span><div><b>Secure checkout</b><small>Safe and encrypted</small></div></div>
      <div className="perk"><span>💬</span><div><b>Friendly support</b><small>We reply fast</small></div></div>
    </div>

    <div className="footerGrid">
      <div className="footerBrand">
        <div className="footerLogo">Lowkey<span>.</span></div>
        <p>Quiet style, made to be worn every day. Simple pieces, honest prices. ✨</p>
        <div className="socials">
          <a href="#" aria-label="Instagram">📸</a>
          <a href="#" aria-label="WhatsApp">💬</a>
          <a href="#" aria-label="YouTube">▶️</a>
          <a href="#" aria-label="Email">✉️</a>
        </div>
      </div>

      <nav className="footerCol" aria-label="Shop">
        <h4>🛍️ Shop</h4>
        <a href="/">All products</a>
        <a href="/cart">Your cart</a>
        <a href="#">New arrivals</a>
      </nav>

      <nav className="footerCol" aria-label="Help">
        <h4>🤝 Help</h4>
        <a href="#">Shipping info</a>
        <a href="#">Returns</a>
        <a href="#">Contact us</a>
      </nav>

      <div className="footerCol">
        <h4>📍 Visit us</h4>
        <span>Hyderabad, Telangana</span>
        <span>hello@lowkey.store</span>
        <span>Mon–Sat, 10am–7pm</span>
      </div>
    </div>
  </div>

  <div className="footerBottom">
    <div className="wrap">
      <span>© 2026 Lowkey. All rights reserved.</span>
      <span>Demo store, no real payments 💳</span>
    </div>
  </div>
</footer>

      {open && (
        <>
          <div className="shade" onClick={() => setOpen(false)} />
          <aside className="drawer" aria-label="Cart">
            <div className="row" style={{ marginTop: 0 }}>
              <h2 style={{ fontSize: 30 }}>Your cart</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart">✕</button>
            </div>
            <div className="items">
              {lines.length === 0 && <p style={{ color: "var(--muted)" }}>Your cart is empty. Add a product to get started.</p>}
              {lines.map((p) => (
                <div className="line" key={p.id}>
                  <div>
                    <div className="cart-product-info">
                      <div>{p.name}</div>

                      <div className="art">
                        {p.image
                          ? <Image src={p.image} alt={p.name} width={30} height={30} />
                          : <Art shape={p.shape} tint={p.tint} />}
                      </div>
                    </div>

                    <div className="qty">
                      <button onClick={() => change(p.id, -1)} aria-label="Decrease">−</button>
                      {cart[p.id]}
                      <button onClick={() => change(p.id, 1)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div>{inr(p.price * cart[p.id])}</div>
                </div>
              ))}
            </div>
            <div className="total"><span>Total</span><span>{inr(total)}</span></div>
            <button className="btn" disabled={!count} onClick={() => { setCart({}); setOpen(false); setToast("Order placed (demo)"); }}>
              Place order
            </button>
          </aside>
        </>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
