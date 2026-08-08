import { useState, useMemo, useEffect } from "react";

/* ─────────────────────────────────────────────────────────────
   ROYAL RIDES · Hyderabad — Luxury Car Rental (single-page, no backend)
   Single-file interactive mockup of the customer-facing site:
   Home → Fleet → Car Detail → Wedding-aware Booking Flow → Confirmation
   Built as a design + flow prototype for the Next.js build.
   ───────────────────────────────────────────────────────────── */

const FLEET = [
  {
    id: "sclass",
    brand: "Mercedes-Benz",
    model: "S-Class",
    year: 2023,
    tone: ["#1a1a1f", "#2e2b33"],
    hourly: 9500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    colour: "Obsidian Black",
    available: true,
    tags: ["Wedding", "VIP", "Corporate"],
    features: ["Executive rear lounge", "Burmester 3D audio", "Ambient lighting (64 colours)", "Massage rear seats", "Panoramic sunroof", "Decoration compatible"],
  },
  {
    id: "bmw7",
    brand: "BMW",
    model: "7 Series",
    year: 2022,
    tone: ["#101418", "#26303a"],
    hourly: 8500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    colour: "Mineral White",
    available: true,
    tags: ["Wedding", "Corporate"],
    features: ["Sky Lounge roof", "Rear executive seating", "Bowers & Wilkins audio", "Soft-close doors", "Decoration compatible"],
  },
  {
    id: "a8l",
    brand: "Audi",
    model: "A8 L",
    year: 2022,
    tone: ["#15161a", "#33313b"],
    hourly: 8000,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    colour: "Vesuvius Grey",
    available: false,
    tags: ["Photoshoot", "Corporate"],
    features: ["Matrix LED signature", "Relaxation rear seat", "Bang & Olufsen audio", "Quattro AWD"],
  },
  {
    id: "vogue",
    brand: "Range Rover",
    model: "Vogue",
    year: 2021,
    tone: ["#14170f", "#2c3324"],
    hourly: 10000,
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    colour: "Santorini Black",
    available: true,
    tags: ["Wedding", "VIP", "Movie Shoot"],
    features: ["Commanding presence", "Meridian audio", "Rear privacy glass", "Air suspension entry mode", "Decoration compatible"],
  },
  {
    id: "eclass",
    brand: "Mercedes-Benz",
    model: "E-Class",
    year: 2023,
    tone: ["#17151a", "#312b36"],
    hourly: 4500,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    colour: "Polar White",
    available: true,
    tags: ["Wedding", "Photoshoot", "Airport"],
    features: ["Chauffeur package", "Ambient lighting", "Reclining rear seats", "Decoration compatible"],
  },
  {
    id: "xf",
    brand: "Jaguar",
    model: "XF",
    year: 2020,
    tone: ["#0f1416", "#233036"],
    hourly: 4000,
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    colour: "British Racing Green",
    available: true,
    tags: ["Photoshoot", "Movie Shoot"],
    features: ["Cinematic profile", "Meridian audio", "Sport styling"],
  },
];

const OCCASIONS = [
  { id: "wedding", label: "Wedding", wedding: true },
  { id: "reception", label: "Reception", wedding: true },
  { id: "engagement", label: "Engagement", wedding: true },
  { id: "prewedding", label: "Pre-Wedding Shoot", wedding: true },
  { id: "photoshoot", label: "Photoshoot" },
  { id: "movie", label: "Movie / Ad Shoot" },
  { id: "corporate", label: "Corporate Event" },
  { id: "airport", label: "Airport Transfer" },
  { id: "birthday", label: "Birthday / Anniversary" },
  { id: "other", label: "Other" },
];

const PACKAGES = [
  { id: "4h", label: "4-Hour Package", hours: 4, factor: 3.6 },
  { id: "8h", label: "8-Hour Package", hours: 8, factor: 6.8 },
  { id: "day", label: "Full-Day Package", hours: 12, factor: 9.5 },
];

const DECOR_OPTIONS = [
  { id: "none", label: "No decoration", price: 0 },
  { id: "ribbon", label: "Premium ribbon decoration", price: 2500 },
  { id: "fresh", label: "Fresh flower decoration", price: 4000 },
  { id: "bonnet", label: "Floral bonnet arrangement", price: 5500 },
  { id: "royal", label: "Full royal wedding decoration", price: 9000 },
];

const ADDONS = [
  { id: "nameplate", label: "Bride & groom name plate", price: 1000, weddingOnly: true },
  { id: "hashtag", label: "Wedding hashtag plate", price: 800, weddingOnly: true },
  { id: "redcarpet", label: "Red carpet arrival", price: 3500, weddingOnly: true },
  { id: "photography", label: "Photography package (2 hrs)", price: 6000, weddingOnly: false },
  { id: "convoy", label: "Additional luxury car (convoy)", price: 15000, weddingOnly: false },
];

const LOCATIONS = ["Jubilee Hills", "Banjara Hills", "Gachibowli", "Madhapur", "Hitech City", "Financial District", "Kondapur", "Secunderabad", "Shamshabad Airport", "Other (Hyderabad)"];

const inr = (n) => "₹" + n.toLocaleString("en-IN");

/* ───────────────────────── Root ───────────────────────── */

export default function App() {
  const [view, setView] = useState({ name: "home" }); // home | car | booking | done
  const [booking, setBooking] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, [view.name, view.carId]);

  return (
    <div className="site">
      <StyleBlock />
      <Nav onHome={() => setView({ name: "home" })} onBook={() => setView({ name: "booking" })} />
      {view.name === "home" && (
        <Home
          onOpenCar={(id) => setView({ name: "car", carId: id })}
          onBook={(id) => setView({ name: "booking", carId: id })}
        />
      )}
      {view.name === "car" && (
        <CarDetail
          car={FLEET.find((c) => c.id === view.carId)}
          onBack={() => setView({ name: "home" })}
          onBook={() => setView({ name: "booking", carId: view.carId })}
        />
      )}
      {view.name === "booking" && (
        <BookingFlow
          initialCarId={view.carId}
          onDone={(b) => { setBooking(b); setView({ name: "done" }); }}
          onCancel={() => setView({ name: "home" })}
        />
      )}
      {view.name === "done" && booking && (
        <Confirmation booking={booking} onHome={() => setView({ name: "home" })} />
      )}
      <Footer />
      {view.name !== "booking" && <WhatsAppFloat />}
    </div>
  );
}

/* ───────────────────────── Chrome ───────────────────────── */

function Nav({ onHome, onBook }) {
  return (
    <header className="nav">
      <button className="brand" onClick={onHome}>
        <span className="brand-mark">R</span>
        <span className="brand-text">ROYAL RIDES<span className="brand-city"> · Hyderabad</span></span>
      </button>
      <nav className="nav-links">
        <button className="nav-link" onClick={onHome}>Fleet</button>
        <button className="nav-link" onClick={onHome}>Weddings</button>
        <button className="nav-link" onClick={onHome}>Productions</button>
        <button className="btn btn-gold btn-sm" onClick={onBook}>Book now</button>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="brand-text" style={{ fontSize: 20 }}>ROYAL RIDES<span className="brand-city"> · Hyderabad</span></div>
          <p className="muted" style={{ maxWidth: 380, marginTop: 10 }}>
            Chauffeur-driven luxury cars for weddings, productions and VIP travel across Hyderabad. Serving Jubilee Hills to Shamshabad, and everywhere in between.
          </p>
        </div>
        <div className="footer-cols">
          <div>
            <div className="eyebrow">Services</div>
            <div className="footer-link">Wedding cars</div>
            <div className="footer-link">Photoshoot rentals</div>
            <div className="footer-link">Movie & ad shoots</div>
            <div className="footer-link">Airport transfers</div>
          </div>
          <div>
            <div className="eyebrow">Company</div>
            <div className="footer-link">About us</div>
            <div className="footer-link">Testimonials</div>
            <div className="footer-link">Cancellation policy</div>
            <div className="footer-link">Contact</div>
          </div>
        </div>
      </div>
      <div className="footer-base">© 2026 Royal Rides · Hyderabad, Telangana</div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <button
      className="wa-float"
      onClick={() => alert("Opens wa.me link with a pre-filled message:\n\n“Hi, I'm interested in booking a luxury car in Hyderabad. Please share availability and pricing.”")}
      aria-label="Chat on WhatsApp"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.6.1-.8l.4-.5c.1-.2.1-.3.2-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.6 1.1 2.8c.1.2 1.9 2.9 4.6 4 .6.3 1.1.5 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.4Z"/></svg>
      <span>Chat on WhatsApp</span>
    </button>
  );
}

/* ───────────────────────── Home ───────────────────────── */

function Home({ onOpenCar, onBook }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Wedding", "Photoshoot", "Movie Shoot", "VIP", "Corporate", "Airport"];
  const cars = FLEET.filter((c) => filter === "All" || c.tags.includes(filter));

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-veil" />
        <div className="hero-inner">
          <div className="eyebrow gold">Chauffeur-driven · Hyderabad</div>
          <h1 className="hero-title">Arrive in<br /><em>Luxury.</em></h1>
          <p className="hero-sub">
            A private fleet of nine luxury cars for your most important moments — weddings, film productions, and VIP arrivals across Hyderabad.
          </p>
          <div className="hero-ctas">
            <button className="btn btn-gold" onClick={() => document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" })}>Browse the fleet</button>
            <button className="btn btn-ghost" onClick={() => onBook()}>Book now</button>
          </div>
          <div className="hero-facts">
            <div><strong>9</strong><span>luxury cars</span></div>
            <div className="hero-fact-rule" />
            <div><strong>Chauffeur</strong><span>always included</span></div>
            <div className="hero-fact-rule" />
            <div><strong>500+</strong><span>events served</span></div>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section className="section" id="fleet">
        <div className="section-head">
          <div>
            <div className="eyebrow gold">The Fleet</div>
            <h2 className="section-title">Choose your arrival</h2>
          </div>
          <div className="filters">
            {filters.map((f) => (
              <button key={f} className={"chip" + (filter === f ? " chip-on" : "")} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <div className="fleet-grid">
          {cars.map((c) => (
            <article key={c.id} className="card">
              <div className="card-photo" style={{ background: `linear-gradient(140deg, ${c.tone[0]}, ${c.tone[1]})` }}>
                <span className="photo-note">Photography placeholder</span>
                <span className={"badge " + (c.available ? "badge-ok" : "badge-off")}>{c.available ? "Available" : "Booked"}</span>
                <div className="card-model">
                  <div className="card-brand">{c.brand}</div>
                  <div className="card-name">{c.model}</div>
                </div>
              </div>
              <div className="card-body">
                <div className="spec-row">
                  <span>{c.year}</span><i />
                  <span>{c.seats} seats</span><i />
                  <span>{c.transmission}</span><i />
                  <span>{c.fuel}</span>
                </div>
                <div className="card-foot">
                  <div className="price">
                    <span className="price-from">from</span> {inr(c.hourly)}<span className="price-unit">/hr</span>
                    <div className="chauffeur-note">Professional chauffeur included</div>
                  </div>
                  <div className="card-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => onOpenCar(c.id)}>Details</button>
                    <button className="btn btn-gold btn-sm" disabled={!c.available} onClick={() => onBook(c.id)}>Book</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Wedding packages */}
      <section className="section section-alt">
        <div className="eyebrow gold">Wedding Cars in Hyderabad</div>
        <h2 className="section-title">The royal entry, done properly</h2>
        <p className="muted" style={{ maxWidth: 620 }}>
          From a single decorated bridal car to a coordinated five-car convoy — every package includes a professional chauffeur, fuel within city limits, and full vehicle preparation.
        </p>
        <div className="pkg-grid">
          {[
            { name: "Wedding Essential", desc: "Luxury car · chauffeur · 4 hours · ribbon decoration", price: "from ₹22,000" },
            { name: "Wedding Premium", desc: "Luxury car · chauffeur · 6 hours · fresh flower decoration · name plate", price: "from ₹34,000" },
            { name: "Royal Wedding", desc: "Flagship car · premium decoration · red carpet arrival · extended hours", price: "from ₹52,000" },
            { name: "Luxury Convoy", desc: "Bridal car + 2–4 matching cars · chauffeurs · coordinated arrival", price: "Custom quote" },
          ].map((p) => (
            <div key={p.name} className="pkg">
              <div className="pkg-name">{p.name}</div>
              <div className="pkg-desc">{p.desc}</div>
              <div className="pkg-price">{p.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="eyebrow gold">How booking works</div>
        <h2 className="section-title">Reserved in four steps</h2>
        <div className="steps-grid">
          {[
            ["Choose your car", "Browse the fleet, compare packages, and check live availability for your date."],
            ["Tell us the occasion", "Wedding, shoot, or transfer — the booking adapts, with decoration options for weddings."],
            ["Pay the advance by UPI", "See a full price breakdown, then scan our UPI QR to pay a small advance and hold your date."],
            ["We handle the rest", "Send your booking to us on WhatsApp in one tap — decorated car and chauffeur arrive on time."],
          ].map(([t, d], i) => (
            <div key={t} className="step">
              <div className="step-rule"><span className="step-dot" /></div>
              <div className="step-title">{t}</div>
              <div className="muted">{d}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

/* ───────────────────────── Car detail ───────────────────────── */

function CarDetail({ car, onBack, onBook }) {
  if (!car) return null;
  const pkgs = PACKAGES.map((p) => ({ ...p, price: Math.round((car.hourly * p.factor) / 500) * 500 }));
  return (
    <main className="section">
      <button className="backlink" onClick={onBack}>← Back to fleet</button>
      <div className="detail-grid">
        <div>
          <div className="detail-photo" style={{ background: `linear-gradient(150deg, ${car.tone[0]}, ${car.tone[1]})` }}>
            <span className="photo-note">Hero photograph</span>
            <div className="card-model">
              <div className="card-brand">{car.brand}</div>
              <div className="card-name" style={{ fontSize: 40 }}>{car.model}</div>
            </div>
          </div>
          <div className="thumb-row">
            {["Exterior", "Interior", "Rear seats", "Video tour"].map((t) => (
              <div key={t} className="thumb" style={{ background: `linear-gradient(150deg, ${car.tone[1]}, ${car.tone[0]})` }}>{t}</div>
            ))}
          </div>
        </div>
        <div>
          <div className="eyebrow gold">{car.year} · {car.colour}</div>
          <h1 className="detail-title">{car.brand} {car.model}</h1>
          <div className="spec-row" style={{ margin: "14px 0 6px" }}>
            <span>{car.seats} seats</span><i /><span>{car.transmission}</span><i /><span>{car.fuel}</span><i />
            <span className={car.available ? "ok-text" : "off-text"}>{car.available ? "Available" : "Currently booked"}</span>
          </div>
          <div className="chauffeur-banner">Professional chauffeur included · Fuel within Hyderabad included</div>

          <div className="eyebrow" style={{ marginTop: 26 }}>Features</div>
          <ul className="feature-list">
            {car.features.map((f) => <li key={f}>{f}</li>)}
          </ul>

          <div className="eyebrow" style={{ marginTop: 26 }}>Packages</div>
          <div className="pkg-lines">
            <div className="pkg-line"><span>Hourly</span><span>{inr(car.hourly)}/hr</span></div>
            {pkgs.map((p) => (
              <div key={p.id} className="pkg-line"><span>{p.label}</span><span>{inr(p.price)}</span></div>
            ))}
            <div className="pkg-line muted-line"><span>Extra hour</span><span>{inr(Math.round(car.hourly * 0.6 / 100) * 100)}/hr</span></div>
          </div>
          <p className="fineprint">Decoration, extra kilometres, tolls and parking billed separately. Interstate travel by custom quote.</p>

          <div className="detail-ctas">
            <button className="btn btn-gold" disabled={!car.available} onClick={onBook}>Book this car</button>
            <button className="btn btn-ghost" onClick={() => alert("Opens WhatsApp with:\n\n“Hi, I'm interested in the " + car.brand + " " + car.model + ". Please share availability and pricing.”")}>Request custom quote</button>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ───────────────────────── Booking flow ───────────────────────── */

function BookingFlow({ initialCarId, onDone, onCancel }) {
  const [step, setStep] = useState(0);
  const [carId, setCarId] = useState(initialCarId || null);
  const [occasion, setOccasion] = useState(null);
  const [pkgId, setPkgId] = useState("4h");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("17:00");
  const [pickup, setPickup] = useState("");
  const [venue, setVenue] = useState("");
  const [decor, setDecor] = useState("none");
  const [addons, setAddons] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const car = FLEET.find((c) => c.id === carId);
  const occ = OCCASIONS.find((o) => o.id === occasion);
  const isWedding = !!occ?.wedding;
  const pkg = PACKAGES.find((p) => p.id === pkgId);

  const price = useMemo(() => {
    if (!car || !pkg) return null;
    const base = Math.round((car.hourly * pkg.factor) / 500) * 500;
    const decorPrice = DECOR_OPTIONS.find((d) => d.id === decor)?.price || 0;
    const addonItems = ADDONS.filter((a) => addons.includes(a.id));
    const addonsTotal = addonItems.reduce((s, a) => s + a.price, 0);
    const subtotal = base + (isWedding ? decorPrice : 0) + addonsTotal;
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + gst;
    const advance = Math.round((total * 0.3) / 100) * 100;
    return { base, decorPrice, addonItems, addonsTotal, gst, total, advance, balance: total - advance };
  }, [car, pkg, decor, addons, isWedding]);

  const steps = ["Car", "Occasion", "Schedule", isWedding ? "Decoration" : "Add-ons", "Review", "Details"];
  const canNext =
    (step === 0 && car) ||
    (step === 1 && occasion) ||
    (step === 2 && date && pickup) ||
    step === 3 || step === 4 ||
    (step === 5 && name.trim() && phone.trim().length >= 10);

  const submit = () => {
    const id = "LCR-HYD-2026-" + String(Math.floor(Math.random() * 900) + 100).padStart(5, "0");
    onDone({ id, car, occ, pkg, date, time, pickup, venue, decor: DECOR_OPTIONS.find((d) => d.id === decor), price, name, phone, isWedding });
  };

  return (
    <main className="section booking">
      <button className="backlink" onClick={onCancel}>← Cancel booking</button>
      <div className="eyebrow gold">Reserve your car</div>
      <h1 className="section-title">{isWedding ? "Wedding booking" : "New booking"}</h1>

      <div className="stepper">
        {steps.map((s, i) => (
          <div key={s} className={"stepper-item" + (i === step ? " on" : i < step ? " done" : "")}>
            <span className="stepper-num">{i < step ? "✓" : i + 1}</span>{s}
          </div>
        ))}
      </div>

      <div className="booking-grid">
        <div className="booking-panel">
          {step === 0 && (
            <>
              <PanelTitle t="Select your vehicle" d="Only cars available for chauffeur-driven hire are shown." />
              <div className="pick-grid">
                {FLEET.filter((c) => c.available).map((c) => (
                  <button key={c.id} className={"pick" + (carId === c.id ? " pick-on" : "")} onClick={() => setCarId(c.id)}>
                    <span className="pick-swatch" style={{ background: `linear-gradient(140deg, ${c.tone[0]}, ${c.tone[1]})` }} />
                    <span className="pick-main">{c.brand} {c.model}</span>
                    <span className="pick-sub">from {inr(c.hourly)}/hr</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <PanelTitle t="What's the occasion?" d="Wedding occasions unlock decoration options in the next steps." />
              <div className="occ-grid">
                {OCCASIONS.map((o) => (
                  <button key={o.id} className={"chip chip-lg" + (occasion === o.id ? " chip-on" : "")} onClick={() => setOccasion(o.id)}>
                    {o.label}{o.wedding && <span className="chip-mark">✦</span>}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <PanelTitle t="Date, time and locations" d="We currently operate within Hyderabad only." />
              <div className="form-grid">
                <label className="field"><span>Date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
                <label className="field"><span>Reporting time</span><input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
                <label className="field"><span>Package</span>
                  <select value={pkgId} onChange={(e) => setPkgId(e.target.value)}>
                    {PACKAGES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                  </select>
                </label>
                <label className="field"><span>Pickup location</span>
                  <select value={pickup} onChange={(e) => setPickup(e.target.value)}>
                    <option value="">Select area…</option>
                    {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </label>
                <label className="field field-wide"><span>{isWedding ? "Venue" : "Event / drop location"} (optional)</span>
                  <input placeholder={isWedding ? "e.g. Taj Falaknuma Palace" : "e.g. Ramoji Film City"} value={venue} onChange={(e) => setVenue(e.target.value)} />
                </label>
              </div>
            </>
          )}

          {step === 3 && isWedding && (
            <>
              <PanelTitle t="Decoration" d="Decoration is optional and priced separately — never hidden in the base rate." />
              <div className="decor-list">
                {DECOR_OPTIONS.map((d) => (
                  <button key={d.id} className={"row-pick" + (decor === d.id ? " row-on" : "")} onClick={() => setDecor(d.id)}>
                    <span className="row-radio" /><span className="row-label">{d.label}</span>
                    <span className="row-price">{d.price ? "+ " + inr(d.price) : "₹0"}</span>
                  </button>
                ))}
              </div>
              <PanelTitle t="Wedding add-ons" d="" small />
              <AddonList list={ADDONS.filter((a) => a.weddingOnly || true)} addons={addons} setAddons={setAddons} />
              <label className="field field-wide" style={{ marginTop: 16 }}>
                <span>Decoration preferences (colours, theme, hashtag…)</span>
                <textarea rows={2} placeholder="e.g. White roses with golden ribbons — reference image on WhatsApp" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </label>
              <div className="upload-hint">＋ Upload a reference image (enabled in build)</div>
            </>
          )}

          {step === 3 && !isWedding && (
            <>
              <PanelTitle t="Add-ons" d="Optional extras for your booking." />
              <AddonList list={ADDONS.filter((a) => !a.weddingOnly)} addons={addons} setAddons={setAddons} />
            </>
          )}

          {step === 4 && price && (
            <>
              <PanelTitle t="Price breakdown" d="Every charge is itemised. The advance reserves your car and date." />
              <div className="bill">
                <BillLine l={`${car.brand} ${car.model} — ${pkg.label}`} v={inr(price.base)} />
                {isWedding && price.decorPrice > 0 && <BillLine l={DECOR_OPTIONS.find((d) => d.id === decor).label} v={"+ " + inr(price.decorPrice)} />}
                {price.addonItems.map((a) => <BillLine key={a.id} l={a.label} v={"+ " + inr(a.price)} />)}
                <BillLine l="GST (5%)" v={"+ " + inr(price.gst)} />
                <div className="bill-total"><span>Estimated total</span><span>{inr(price.total)}</span></div>
                <div className="bill-adv">
                  <div><span className="adv-label">Advance to reserve</span><strong>{inr(price.advance)}</strong></div>
                  <div><span className="adv-label">Balance on event day</span><strong>{inr(price.balance)}</strong></div>
                </div>
              </div>
              <p className="fineprint">Extra hours billed at 60% of the hourly rate. Waiting beyond 30 minutes, extra kilometres, tolls and parking charged as incurred.</p>
            </>
          )}

          {step === 5 && (
            <>
              <PanelTitle t="Your details" d="We'll confirm on WhatsApp within a few minutes." />
              <div className="form-grid">
                <label className="field"><span>Full name</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Rahul Verma" /></label>
                <label className="field"><span>WhatsApp number</span><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98XXX XXXXX" /></label>
                <label className="field field-wide"><span>Special requirements (optional)</span>
                  <textarea rows={2} placeholder="Anything the chauffeur or decoration team should know" />
                </label>
              </div>
              <div className="pay-note">On the next screen you'll get your booking summary, our UPI QR to pay the advance of <strong>{price ? inr(price.advance) : "—"}</strong>, and a button that sends your booking to us on WhatsApp.</div>
            </>
          )}

          <div className="panel-actions">
            {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>Back</button>}
            {step < 5 && <button className="btn btn-gold" disabled={!canNext} onClick={() => setStep(step + 1)}>Continue</button>}
            {step === 5 && <button className="btn btn-gold" disabled={!canNext} onClick={submit}>Get my booking</button>}
          </div>
        </div>

        {/* Live summary rail */}
        <aside className="rail">
          <div className="eyebrow">Booking summary</div>
          <RailLine k="Car" v={car ? `${car.brand} ${car.model}` : "—"} />
          <RailLine k="Occasion" v={occ?.label || "—"} />
          <RailLine k="Date" v={date || "—"} />
          <RailLine k="Time" v={date ? time : "—"} />
          <RailLine k="Package" v={pkg?.label || "—"} />
          <RailLine k="Pickup" v={pickup || "—"} />
          {isWedding && <RailLine k="Decoration" v={DECOR_OPTIONS.find((d) => d.id === decor)?.label || "—"} />}
          <div className="rail-total">
            <span>Estimated total</span>
            <strong>{price ? inr(price.total) : "—"}</strong>
          </div>
          <div className="rail-chauffeur">Professional chauffeur included</div>
        </aside>
      </div>

      {/* Mobile-only sticky total bar */}
      <div className="mobile-bar">
        <div>
          <div className="mobile-bar-label">{car ? `${car.brand} ${car.model}` : "Estimated total"}</div>
          <div className="mobile-bar-total">{price ? inr(price.total) : "—"}</div>
        </div>
        <div className="mobile-bar-adv">
          <span>Advance</span>
          <strong>{price ? inr(price.advance) : "—"}</strong>
        </div>
      </div>
    </main>
  );
}

function AddonList({ list, addons, setAddons }) {
  return (
    <div className="decor-list">
      {list.map((a) => {
        const on = addons.includes(a.id);
        return (
          <button key={a.id} className={"row-pick" + (on ? " row-on" : "")}
            onClick={() => setAddons(on ? addons.filter((x) => x !== a.id) : [...addons, a.id])}>
            <span className="row-check">{on ? "✓" : ""}</span>
            <span className="row-label">{a.label}</span>
            <span className="row-price">+ {inr(a.price)}</span>
          </button>
        );
      })}
    </div>
  );
}

const PanelTitle = ({ t, d, small }) => (
  <div style={{ marginBottom: 18, marginTop: small ? 26 : 0 }}>
    <div className="panel-title">{t}</div>
    {d && <div className="muted" style={{ fontSize: 14 }}>{d}</div>}
  </div>
);
const BillLine = ({ l, v }) => <div className="bill-line"><span>{l}</span><span>{v}</span></div>;
const RailLine = ({ k, v }) => <div className="rail-line"><span>{k}</span><span>{v}</span></div>;

/* ───────────────────────── Confirmation ───────────────────────── */

// ── Configure these two for the live site ──────────────────
const OWNER_WHATSAPP = "919800000000"; // country code + number, no +
const UPI_ID = "royalrides@upi";       // your UPI ID; also replace the QR image

function Confirmation({ booking, onHome }) {
  const b = booking;

  const waMessage =
`NEW BOOKING — Royal Rides
${b.id}
Name: ${b.name || "Customer"}
Phone: ${b.phone || ""}
Car: ${b.car.brand} ${b.car.model}
Occasion: ${b.occ.label}
Date: ${b.date} · ${b.time}
Pickup: ${b.pickup}${b.venue ? `\nVenue: ${b.venue}` : ""}${b.isWedding ? `\nDecoration: ${b.decor.label}` : ""}
Estimated total: ${inr(b.price.total)}
Advance: ${inr(b.price.advance)}
(I'm paying the advance via UPI now)`;

  const waHref = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(waMessage)}`;
  const upiHref = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent("Royal Rides")}&am=${b.price.advance}&cu=INR&tn=${encodeURIComponent(b.id)}`;

  return (
    <main className="section confirm">
      <div className="confirm-card">
        <div className="confirm-seal">✦</div>
        <div className="eyebrow gold">Your booking</div>
        <h1 className="section-title" style={{ marginBottom: 4 }}>{b.id}</h1>
        <p className="muted">Save this booking ID. Pay the advance by UPI below, then send your booking to us on WhatsApp — we'll confirm your car right away.</p>

        <div className="bill" style={{ textAlign: "left", marginTop: 22 }}>
          <BillLine l="Car" v={`${b.car.brand} ${b.car.model}`} />
          <BillLine l="Occasion" v={b.occ.label} />
          <BillLine l="Date & time" v={`${b.date} · ${b.time}`} />
          <BillLine l="Pickup" v={b.pickup} />
          {b.venue && <BillLine l="Venue" v={b.venue} />}
          {b.isWedding && <BillLine l="Decoration" v={b.decor.label} />}
          <div className="bill-total"><span>Estimated total</span><span>{inr(b.price.total)}</span></div>
          <div className="bill-adv">
            <div><span className="adv-label">Advance to reserve</span><strong>{inr(b.price.advance)}</strong></div>
            <div><span className="adv-label">Balance on event day</span><strong>{inr(b.price.balance)}</strong></div>
          </div>
        </div>

        {/* UPI QR advance payment */}
        <div className="qr-block">
          <div className="eyebrow gold" style={{ marginBottom: 12 }}>Scan to pay advance · {inr(b.price.advance)}</div>
          <div className="qr-frame">
            {/* Replace this placeholder with your real UPI QR image */}
            <svg viewBox="0 0 200 200" width="164" height="164" aria-label="UPI QR placeholder">
              <rect width="200" height="200" fill="#fff" />
              <g fill="#111">
                <rect x="20" y="20" width="50" height="50"/><rect x="130" y="20" width="50" height="50"/><rect x="20" y="130" width="50" height="50"/>
                <rect x="30" y="30" width="30" height="30" fill="#fff"/><rect x="140" y="30" width="30" height="30" fill="#fff"/><rect x="30" y="140" width="30" height="30" fill="#fff"/>
                <rect x="38" y="38" width="14" height="14"/><rect x="148" y="38" width="14" height="14"/><rect x="38" y="148" width="14" height="14"/>
                <rect x="90" y="30" width="10" height="10"/><rect x="110" y="50" width="10" height="10"/><rect x="90" y="70" width="20" height="10"/>
                <rect x="80" y="90" width="10" height="10"/><rect x="100" y="100" width="10" height="10"/><rect x="120" y="90" width="10" height="10"/>
                <rect x="140" y="110" width="10" height="10"/><rect x="90" y="120" width="10" height="10"/><rect x="110" y="130" width="20" height="10"/>
                <rect x="130" y="150" width="10" height="10"/><rect x="150" y="140" width="10" height="10"/><rect x="90" y="150" width="10" height="20"/>
                <rect x="160" y="160" width="20" height="20"/>
              </g>
            </svg>
          </div>
          <div className="qr-upi">or pay to <strong>{UPI_ID}</strong></div>
          <a className="btn btn-ghost btn-sm" style={{ marginTop: 10 }} href={upiHref}>Open in UPI app</a>
        </div>

        <a className="btn btn-gold wa-send" href={waHref} target="_blank" rel="noopener noreferrer">
          Send booking on WhatsApp →
        </a>
        <p className="fineprint" style={{ marginTop: 10 }}>Opens WhatsApp with your full booking details pre-filled — just press send.</p>

        <button className="btn btn-ghost" style={{ marginTop: 14 }} onClick={onHome}>Back to home</button>
      </div>
    </main>
  );
}

/* ───────────────────────── Styles ───────────────────────── */

function StyleBlock() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Marcellus&family=Manrope:wght@400;500;600;700&display=swap');
      :root{
        --ink:#0B0B0D; --panel:#121215; --panel-2:#17171B; --line:rgba(255,255,255,.09);
        --ivory:#F2EFE7; --mist:#9A968C; --gold:#C6A45C; --gold-soft:rgba(198,164,92,.14);
        --ok:#7FB77E; --off:#B0756A;
        --display:'Marcellus', Georgia, serif; --body:'Manrope', 'Segoe UI', sans-serif;
      }
      *{box-sizing:border-box; margin:0}
      .site{background:var(--ink); color:var(--ivory); font-family:var(--body); min-height:100vh; -webkit-font-smoothing:antialiased}
      button{font-family:var(--body); cursor:pointer}
      .muted{color:var(--mist); line-height:1.65}
      .eyebrow{font-size:11px; letter-spacing:.28em; text-transform:uppercase; color:var(--mist); margin-bottom:10px}
      .eyebrow.gold{color:var(--gold)}
      .gold{color:var(--gold)}

      /* Nav */
      .nav{position:sticky; top:0; z-index:40; display:flex; justify-content:space-between; align-items:center;
        padding:16px 5vw; background:rgba(11,11,13,.82); backdrop-filter:blur(14px); border-bottom:1px solid var(--line)}
      .brand{display:flex; align-items:center; gap:12px; background:none; border:none; color:var(--ivory)}
      .brand-mark{width:34px; height:34px; border:1px solid var(--gold); color:var(--gold); display:grid; place-items:center;
        font-family:var(--display); font-size:18px; border-radius:2px}
      .brand-text{font-family:var(--display); font-size:17px; letter-spacing:.22em}
      .brand-city{color:var(--mist); letter-spacing:.08em; font-size:13px}
      .nav-links{display:flex; gap:22px; align-items:center}
      .nav-link{background:none; border:none; color:var(--mist); font-size:13px; letter-spacing:.06em}
      .nav-link:hover{color:var(--ivory)}
      @media(max-width:720px){.nav-link{display:none}}
      @media(max-width:420px){
        .nav{padding:12px 5vw}
        .brand-city{display:none}
        .brand-text{font-size:15px}
        .brand-mark{width:30px; height:30px; font-size:16px}
      }

      /* Buttons */
      .btn{border:1px solid transparent; padding:13px 26px; font-size:14px; letter-spacing:.04em; border-radius:2px; transition:.2s; font-weight:600}
      .btn-sm{padding:9px 18px; font-size:13px}
      .btn-gold{background:var(--gold); color:#141109}
      .btn-gold:hover{background:#d6b671}
      .btn-gold:disabled{background:#4a4436; color:#8a8272; cursor:not-allowed}
      .btn-ghost{background:transparent; color:var(--ivory); border-color:rgba(255,255,255,.25)}
      .btn-ghost:hover{border-color:var(--gold); color:var(--gold)}

      /* Hero */
      .hero{position:relative; min-height:88vh; display:flex; align-items:center; overflow:hidden;
        background:radial-gradient(1100px 600px at 78% 30%, #24211a 0%, transparent 60%),
                   radial-gradient(900px 500px at 15% 85%, #16151a 0%, transparent 55%), var(--ink)}
      .hero-veil{position:absolute; inset:0; background:
        repeating-linear-gradient(90deg, transparent 0 119px, rgba(255,255,255,.025) 119px 120px)}
      .hero-inner{position:relative; padding:60px 5vw; max-width:1200px}
      .hero-title{font-family:var(--display); font-size:clamp(52px, 9vw, 108px); line-height:1.02; letter-spacing:.01em; margin:14px 0 22px}
      .hero-title em{font-style:normal; color:var(--gold)}
      .hero-sub{color:var(--mist); max-width:520px; font-size:17px; line-height:1.7}
      .hero-ctas{display:flex; gap:14px; margin-top:34px; flex-wrap:wrap}
      .hero-facts{display:flex; align-items:center; gap:26px; margin-top:60px; flex-wrap:wrap}
      .hero-facts strong{font-family:var(--display); font-size:26px; display:block; letter-spacing:.03em}
      .hero-facts span{font-size:12px; color:var(--mist); letter-spacing:.12em; text-transform:uppercase}
      .hero-fact-rule{width:1px; height:38px; background:var(--line)}

      /* Sections */
      .section{padding:90px 5vw; max-width:1280px; margin:0 auto}
      .section-alt{background:linear-gradient(180deg, transparent, rgba(198,164,92,.03) 30%, transparent); max-width:none}
      .section-alt > *{max-width:1180px; margin-left:auto; margin-right:auto}
      .section-title{font-family:var(--display); font-size:clamp(30px,4vw,44px); margin:6px 0 18px; letter-spacing:.01em}
      .section-head{display:flex; justify-content:space-between; align-items:flex-end; gap:20px; flex-wrap:wrap; margin-bottom:34px}

      .filters{display:flex; gap:8px; flex-wrap:wrap}
      .chip{background:transparent; border:1px solid var(--line); color:var(--mist); padding:8px 16px; border-radius:999px; font-size:13px; transition:.2s}
      .chip:hover{border-color:var(--gold); color:var(--ivory)}
      .chip-on{background:var(--gold-soft); border-color:var(--gold); color:var(--gold)}
      .chip-lg{padding:14px 20px; border-radius:2px; font-size:14px}
      .chip-mark{color:var(--gold); margin-left:8px}

      /* Fleet cards */
      .fleet-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); gap:22px}
      .card{background:var(--panel); border:1px solid var(--line); border-radius:4px; overflow:hidden; transition:.25s}
      .card:hover{border-color:rgba(198,164,92,.45); transform:translateY(-3px)}
      .card-photo{position:relative; aspect-ratio:16/10; display:flex; align-items:flex-end; padding:18px}
      .photo-note{position:absolute; top:12px; left:14px; font-size:10px; letter-spacing:.2em; text-transform:uppercase; color:rgba(255,255,255,.28)}
      .badge{position:absolute; top:12px; right:12px; font-size:11px; letter-spacing:.08em; padding:5px 11px; border-radius:999px}
      .badge-ok{background:rgba(127,183,126,.14); color:var(--ok); border:1px solid rgba(127,183,126,.35)}
      .badge-off{background:rgba(176,117,106,.14); color:var(--off); border:1px solid rgba(176,117,106,.35)}
      .card-brand{font-size:11px; letter-spacing:.24em; text-transform:uppercase; color:var(--mist)}
      .card-name{font-family:var(--display); font-size:28px; letter-spacing:.02em}
      .card-body{padding:18px}
      .spec-row{display:flex; align-items:center; gap:10px; color:var(--mist); font-size:13px; flex-wrap:wrap}
      .spec-row i{width:3px; height:3px; border-radius:50%; background:var(--gold); display:inline-block}
      .card-foot{display:flex; justify-content:space-between; align-items:flex-end; margin-top:16px; gap:12px; flex-wrap:wrap}
      .price{font-family:var(--display); font-size:22px}
      .price-from{font-family:var(--body); font-size:12px; color:var(--mist)}
      .price-unit{font-family:var(--body); font-size:13px; color:var(--mist)}
      .chauffeur-note{font-family:var(--body); font-size:11px; color:var(--gold); letter-spacing:.05em; margin-top:3px}
      .card-actions{display:flex; gap:8px}
      .ok-text{color:var(--ok)} .off-text{color:var(--off)}

      /* Packages */
      .pkg-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:18px; margin-top:36px}
      .pkg{border:1px solid var(--line); padding:26px 22px; border-radius:4px; background:var(--panel); transition:.2s}
      .pkg:hover{border-color:rgba(198,164,92,.5)}
      .pkg-name{font-family:var(--display); font-size:21px; margin-bottom:10px}
      .pkg-desc{color:var(--mist); font-size:13.5px; line-height:1.6; min-height:56px}
      .pkg-price{color:var(--gold); margin-top:16px; letter-spacing:.04em; font-weight:600}

      /* Steps */
      .steps-grid{display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:26px; margin-top:34px}
      .step-rule{height:1px; background:var(--line); position:relative; margin-bottom:18px}
      .step-dot{position:absolute; left:0; top:-3px; width:7px; height:7px; background:var(--gold); border-radius:50%}
      .step-title{font-family:var(--display); font-size:19px; margin-bottom:8px}

      /* Detail */
      .backlink{background:none; border:none; color:var(--mist); font-size:14px; margin-bottom:26px; letter-spacing:.03em}
      .backlink:hover{color:var(--gold)}
      .detail-grid{display:grid; grid-template-columns:1.15fr .85fr; gap:44px}
      @media(max-width:900px){.detail-grid{grid-template-columns:1fr}}
      .detail-photo{position:relative; aspect-ratio:16/10; border-radius:4px; display:flex; align-items:flex-end; padding:24px; border:1px solid var(--line)}
      .thumb-row{display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-top:10px}
      .thumb{aspect-ratio:4/3; border-radius:3px; border:1px solid var(--line); display:grid; place-items:center; font-size:11px; color:var(--mist); letter-spacing:.08em}
      .detail-title{font-family:var(--display); font-size:clamp(30px,4vw,42px)}
      .chauffeur-banner{margin-top:16px; padding:12px 16px; border:1px solid rgba(198,164,92,.35); background:var(--gold-soft); color:var(--gold); font-size:13px; letter-spacing:.04em; border-radius:3px}
      .feature-list{list-style:none; padding:0; display:grid; grid-template-columns:1fr 1fr; gap:8px 18px}
      .feature-list li{color:var(--mist); font-size:14px; padding-left:16px; position:relative}
      .feature-list li::before{content:'✦'; position:absolute; left:0; color:var(--gold); font-size:9px; top:4px}
      .pkg-lines{border:1px solid var(--line); border-radius:3px; overflow:hidden}
      .pkg-line{display:flex; justify-content:space-between; padding:13px 16px; font-size:14px; border-bottom:1px solid var(--line)}
      .pkg-line:last-child{border-bottom:none}
      .pkg-line span:last-child{font-weight:600; color:var(--ivory)}
      .muted-line span{color:var(--mist) !important; font-weight:400 !important}
      .fineprint{color:var(--mist); font-size:12px; margin-top:12px; line-height:1.6}
      .detail-ctas{display:flex; gap:12px; margin-top:26px; flex-wrap:wrap}

      /* Booking */
      .booking-grid{display:grid; grid-template-columns:1fr 320px; gap:34px; margin-top:30px}
      @media(max-width:900px){.booking-grid{grid-template-columns:1fr}}
      .booking-panel{background:var(--panel); border:1px solid var(--line); border-radius:4px; padding:30px}
      .panel-title{font-family:var(--display); font-size:23px; margin-bottom:4px}
      .stepper{display:flex; gap:6px; flex-wrap:wrap; margin-top:10px}
      .stepper-item{display:flex; align-items:center; gap:8px; font-size:12px; letter-spacing:.06em; color:var(--mist);
        padding:7px 13px; border:1px solid var(--line); border-radius:999px}
      .stepper-item.on{color:var(--gold); border-color:var(--gold); background:var(--gold-soft)}
      .stepper-item.done{color:var(--ivory)}
      .stepper-num{font-size:11px; opacity:.8}
      .pick-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:12px}
      .pick{display:flex; flex-direction:column; align-items:flex-start; gap:4px; background:var(--panel-2); border:1px solid var(--line);
        border-radius:3px; padding:14px; color:var(--ivory); text-align:left; transition:.2s}
      .pick:hover{border-color:rgba(198,164,92,.5)}
      .pick-on{border-color:var(--gold); background:var(--gold-soft)}
      .pick-swatch{width:100%; height:56px; border-radius:2px; margin-bottom:8px}
      .pick-main{font-family:var(--display); font-size:16px}
      .pick-sub{font-size:12px; color:var(--mist)}
      .occ-grid{display:flex; flex-wrap:wrap; gap:10px}
      .form-grid{display:grid; grid-template-columns:1fr 1fr; gap:16px}
      @media(max-width:640px){.form-grid{grid-template-columns:1fr}}
      .field{display:flex; flex-direction:column; gap:7px; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:var(--mist)}
      .field-wide{grid-column:1/-1}
      .field input,.field select,.field textarea{background:var(--panel-2); border:1px solid var(--line); color:var(--ivory);
        padding:12px 14px; border-radius:3px; font-family:var(--body); font-size:15px; letter-spacing:0; text-transform:none}
      .field input:focus,.field select:focus,.field textarea:focus{outline:1px solid var(--gold); border-color:var(--gold)}
      .decor-list{display:flex; flex-direction:column; gap:8px}
      .row-pick{display:flex; align-items:center; gap:14px; background:var(--panel-2); border:1px solid var(--line);
        padding:14px 16px; border-radius:3px; color:var(--ivory); text-align:left; transition:.15s}
      .row-pick:hover{border-color:rgba(198,164,92,.5)}
      .row-on{border-color:var(--gold); background:var(--gold-soft)}
      .row-radio{width:14px; height:14px; border-radius:50%; border:1px solid var(--mist); flex-shrink:0}
      .row-on .row-radio{border-color:var(--gold); background:var(--gold)}
      .row-check{width:16px; color:var(--gold); font-size:13px; flex-shrink:0}
      .row-label{flex:1; font-size:14.5px}
      .row-price{color:var(--gold); font-size:14px; font-weight:600}
      .upload-hint{margin-top:10px; border:1px dashed var(--line); padding:14px; text-align:center; color:var(--mist); font-size:13px; border-radius:3px}
      .panel-actions{display:flex; justify-content:flex-end; gap:12px; margin-top:28px; border-top:1px solid var(--line); padding-top:22px}
      .pay-note{margin-top:18px; padding:14px 16px; background:var(--gold-soft); border:1px solid rgba(198,164,92,.3); border-radius:3px; font-size:13.5px; color:var(--ivory); line-height:1.6}

      /* Bill + rail */
      .bill{border:1px solid var(--line); border-radius:3px; padding:6px 0; background:var(--panel-2)}
      .bill-line{display:flex; justify-content:space-between; padding:11px 18px; font-size:14px; color:var(--mist)}
      .bill-line span:last-child{color:var(--ivory)}
      .bill-total{display:flex; justify-content:space-between; padding:14px 18px; border-top:1px solid var(--line); margin-top:4px;
        font-family:var(--display); font-size:19px}
      .bill-adv{display:flex; gap:0; border-top:1px solid var(--line)}
      .bill-adv > div{flex:1; padding:13px 18px}
      .bill-adv > div:first-child{border-right:1px solid var(--line)}
      .adv-label{display:block; font-size:11px; letter-spacing:.1em; text-transform:uppercase; color:var(--mist); margin-bottom:4px}
      .bill-adv strong{color:var(--gold); font-size:17px; font-family:var(--display)}
      .rail{border:1px solid var(--line); border-radius:4px; padding:24px; height:fit-content; position:sticky; top:90px; background:var(--panel)}
      .rail-line{display:flex; justify-content:space-between; gap:12px; padding:9px 0; font-size:13.5px; border-bottom:1px solid var(--line)}
      .rail-line span:first-child{color:var(--mist)}
      .rail-line span:last-child{text-align:right}
      .rail-total{display:flex; justify-content:space-between; padding:16px 0 4px; font-size:15px; align-items:center}
      .rail-total strong{font-family:var(--display); font-size:22px; color:var(--gold)}
      .rail-chauffeur{margin-top:12px; font-size:11.5px; color:var(--gold); letter-spacing:.06em; text-align:center;
        border:1px solid rgba(198,164,92,.3); padding:8px; border-radius:3px; background:var(--gold-soft)}

      /* Confirmation */
      .confirm{display:flex; justify-content:center}
      .confirm-card{max-width:640px; width:100%; text-align:center; background:var(--panel); border:1px solid var(--line); border-radius:4px; padding:44px 38px}
      .confirm-seal{width:56px; height:56px; margin:0 auto 18px; border:1px solid var(--gold); color:var(--gold); border-radius:50%;
        display:grid; place-items:center; font-size:20px}
      .qr-block{margin-top:22px; border:1px solid var(--line); border-radius:3px; padding:22px; background:var(--panel-2)}
      .qr-frame{display:inline-grid; place-items:center; background:#fff; padding:10px; border-radius:4px}
      .qr-upi{margin-top:10px; font-size:13px; color:var(--mist)}
      .qr-upi strong{color:var(--ivory)}
      .wa-send{margin-top:22px; width:100%; text-decoration:none}
      .wa-preview{margin-top:22px; text-align:left; border:1px solid var(--line); border-radius:3px; overflow:hidden}
      .wa-preview-head{padding:10px 16px; font-size:11px; letter-spacing:.14em; text-transform:uppercase; color:var(--mist); border-bottom:1px solid var(--line); background:var(--panel-2)}
      .wa-preview pre{padding:16px; font-size:12.5px; line-height:1.7; color:var(--ivory); font-family:ui-monospace, monospace; white-space:pre-wrap}

      /* WhatsApp float */
      .wa-float{position:fixed; right:22px; bottom:22px; z-index:50; display:flex; align-items:center; gap:10px;
        background:#1E4B3C; color:#CFE9DA; border:1px solid rgba(207,233,218,.25); padding:13px 20px; border-radius:999px;
        font-size:14px; font-weight:600; box-shadow:0 8px 30px rgba(0,0,0,.5); transition:.2s}
      .wa-float:hover{background:#256049}
      @media(max-width:640px){.wa-float span{display:none} .wa-float{padding:14px}}

      /* Footer */
      .footer{border-top:1px solid var(--line); margin-top:40px}
      .footer-inner{max-width:1280px; margin:0 auto; padding:60px 5vw 30px; display:flex; justify-content:space-between; gap:40px; flex-wrap:wrap}
      .footer-cols{display:flex; gap:70px; flex-wrap:wrap}
      .footer-link{color:var(--mist); font-size:13.5px; padding:5px 0; cursor:pointer}
      .footer-link:hover{color:var(--ivory)}
      .footer-base{text-align:center; color:#5b584f; font-size:12px; padding:22px 5vw 30px; letter-spacing:.04em}

      /* ── Mobile (≤640px) ─────────────────────────────── */
      .mobile-bar{display:none}
      @media(max-width:640px){
        .section{padding:52px 5vw}
        .hero{min-height:74vh}
        .hero-inner{padding:44px 5vw}
        .hero-title{font-size:clamp(42px,13vw,64px)}
        .hero-sub{font-size:15px}
        .hero-ctas .btn{flex:1; text-align:center; justify-content:center; display:inline-flex}
        .hero-facts{gap:16px; margin-top:40px}
        .hero-facts strong{font-size:20px}
        .hero-fact-rule{height:30px}
        .section-title{margin-bottom:12px}
        .section-head{align-items:flex-start; margin-bottom:22px}

        /* horizontally scrollable chip rows */
        .filters{flex-wrap:nowrap; overflow-x:auto; -webkit-overflow-scrolling:touch;
          margin:0 -5vw; padding:2px 5vw 8px; scrollbar-width:none; width:calc(100% + 10vw)}
        .filters::-webkit-scrollbar{display:none}
        .chip{flex:0 0 auto}

        .fleet-grid{grid-template-columns:1fr; gap:16px}
        .card-foot{align-items:center}
        .card-actions{width:100%; }
        .card-actions .btn{flex:1; justify-content:center; display:inline-flex; padding-top:12px; padding-bottom:12px}

        .pkg-grid{grid-template-columns:1fr; gap:12px}
        .pkg-desc{min-height:0}
        .steps-grid{gap:20px}

        .detail-grid{gap:26px}
        .detail-photo{padding:16px}
        .thumb-row{gap:7px}
        .feature-list{grid-template-columns:1fr}
        .detail-ctas .btn{flex:1; justify-content:center; display:inline-flex}

        /* booking flow */
        .booking .section-title{font-size:28px}
        .stepper{flex-wrap:nowrap; overflow-x:auto; -webkit-overflow-scrolling:touch;
          margin:10px -5vw 0; padding:2px 5vw 8px; scrollbar-width:none}
        .stepper::-webkit-scrollbar{display:none}
        .stepper-item{flex:0 0 auto; white-space:nowrap}
        .booking-grid{gap:18px; margin-top:18px}
        .booking-panel{padding:20px 16px; border-left:none; border-right:none;
          border-radius:0; margin:0 -5vw; width:calc(100% + 10vw)}
        .panel-title{font-size:20px}
        .pick-grid{grid-template-columns:1fr 1fr; gap:9px}
        .pick{padding:11px}
        .pick-swatch{height:42px}
        .pick-main{font-size:14px}
        .chip-lg{padding:12px 16px; font-size:13.5px}
        .field input,.field select,.field textarea{font-size:16px; padding:13px 14px} /* 16px stops iOS zoom */
        .row-pick{padding:13px 13px}
        .row-label{font-size:14px}
        .panel-actions{position:sticky; bottom:64px; background:var(--panel); margin:22px -16px -20px;
          padding:14px 16px calc(14px + env(safe-area-inset-bottom)); z-index:5}
        .panel-actions .btn{flex:1; justify-content:center; display:inline-flex; padding-top:14px; padding-bottom:14px}

        /* hide the side rail; show the fixed bottom total bar instead */
        .rail{display:none}
        .mobile-bar{display:flex; position:fixed; left:0; right:0; bottom:0; z-index:45;
          justify-content:space-between; align-items:center; gap:14px;
          padding:10px 5vw calc(10px + env(safe-area-inset-bottom));
          background:rgba(11,11,13,.92); backdrop-filter:blur(14px); border-top:1px solid var(--line)}
        .mobile-bar-label{font-size:11px; letter-spacing:.08em; text-transform:uppercase; color:var(--mist)}
        .mobile-bar-total{font-family:var(--display); font-size:21px; color:var(--gold)}
        .mobile-bar-adv{text-align:right; font-size:11px; color:var(--mist); letter-spacing:.06em; text-transform:uppercase}
        .mobile-bar-adv strong{display:block; font-family:var(--display); font-size:15px; color:var(--ivory); letter-spacing:0; text-transform:none}
        .booking{padding-bottom:120px}

        /* bills & confirmation */
        .bill-line{padding:10px 14px; font-size:13.5px}
        .bill-total{padding:13px 14px; font-size:17px}
        .bill-adv{flex-direction:row}
        .bill-adv > div{padding:11px 14px}
        .confirm-card{padding:32px 18px; border-left:none; border-right:none; border-radius:0;
          margin:0 -5vw; width:calc(100% + 10vw)}
        .qr-block{padding:18px 14px}
        .wa-send{padding-top:15px; padding-bottom:15px}

        .footer-inner{padding:44px 5vw 24px; gap:28px}
        .footer-cols{gap:40px}
        .wa-float{right:14px; bottom:calc(14px + env(safe-area-inset-bottom))}
      }

      @media (prefers-reduced-motion: reduce){ *{transition:none !important} }
    `}</style>
  );
}
