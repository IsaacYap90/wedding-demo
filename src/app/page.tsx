"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, FormEvent } from "react";

/* ─── Fade-in wrapper ─── */
const FadeIn = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay }} className={className}>
    {children}
  </motion.div>
);

const SectionTitle = ({ title, sub }: { title: string; sub: string }) => (
  <FadeIn className="text-center mb-12">
    <p className="text-gold uppercase tracking-[0.3em] text-sm mb-2">{sub}</p>
    <h2 className="text-3xl md:text-4xl font-bold text-rose-dark">{title}</h2>
    <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />
  </FadeIn>
);

/* ════════════════════════ 1. HERO ════════════════════════ */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, #fdf5f0 0%, #f8e8e0 30%, #f7e7ce 60%, #fdf5f0 100%)" }}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #c9a84c 1px, transparent 1px), radial-gradient(circle at 80% 20%, #d4837d 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} className="relative z-10 text-center px-6 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-gold text-lg tracking-[0.4em] uppercase mb-4">
          Bliss Weddings SG · 幸福婚礼
        </motion.div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6" style={{ color: "#3d2c2c" }}>
          Your Dream Day,<br /><span className="text-rose">Perfectly Crafted</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto">
          Singapore&apos;s premier AI-powered wedding planner. From intimate garden ceremonies to grand ballroom celebrations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#booking" className="px-8 py-4 bg-rose text-white rounded-full text-lg hover:bg-rose-dark transition-all shadow-lg hover:shadow-xl">
            Book Free Consultation
          </a>
          <a href="#packages" className="px-8 py-4 border-2 border-gold text-gold rounded-full text-lg hover:bg-gold hover:text-white transition-all">
            View Packages
          </a>
        </div>
      </motion.div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <svg width="24" height="24" fill="none" stroke="#c9a84c" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
      </motion.div>
    </section>
  );
}

/* ════════════════════════ 2. AI BUDGET PLANNER ════════════════════════ */
const quizSteps = [
  { q: "How many guests are you expecting?", opts: ["Under 50", "50–100", "100–200", "200–300", "300+"] },
  { q: "What's your dream venue style?", opts: ["Garden / Outdoor", "Hotel Ballroom", "Beach / Resort", "Rooftop", "Restaurant / Intimate"] },
  { q: "What wedding style resonates with you?", opts: ["Classic Elegant", "Modern Minimalist", "Romantic Whimsical", "Rustic Charm", "Luxe Glamour"] },
  { q: "Must-haves? (pick one)", opts: ["Live Band", "Photo Booth", "Drone Photography", "Custom Florals", "Fireworks / Sparklers"] },
  { q: "What's your ideal budget range?", opts: ["$20K – $40K", "$40K – $60K", "$60K – $80K", "$80K – $120K", "$120K+"] },
];

const budgetBreakdowns: Record<string, { venue: number; catering: number; photography: number; florals: number; bridal: number; entertainment: number; misc: number }> = {
  "$20K – $40K": { venue: 8000, catering: 10000, photography: 4000, florals: 3000, bridal: 3000, entertainment: 2000, misc: 2000 },
  "$40K – $60K": { venue: 14000, catering: 18000, photography: 7000, florals: 5000, bridal: 5000, entertainment: 4000, misc: 3000 },
  "$60K – $80K": { venue: 20000, catering: 24000, photography: 10000, florals: 8000, bridal: 7000, entertainment: 6000, misc: 5000 },
  "$80K – $120K": { venue: 30000, catering: 35000, photography: 15000, florals: 12000, bridal: 10000, entertainment: 10000, misc: 8000 },
  "$120K+": { venue: 40000, catering: 45000, photography: 20000, florals: 15000, bridal: 12000, entertainment: 15000, misc: 13000 },
};

function BudgetPlanner() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [showResult, setShowResult] = useState(false);

  const pick = (opt: string) => {
    const next = [...answers, opt];
    setAnswers(next);
    if (next.length < quizSteps.length) setStep(step + 1);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setShowResult(true);
  };

  const reset = () => { setStep(0); setAnswers([]); setEmail(""); setShowResult(false); };

  const budgetKey = answers[4] || "$40K – $60K";
  const bd = budgetBreakdowns[budgetKey] || budgetBreakdowns["$40K – $60K"];
  const total = Object.values(bd).reduce((a, b) => a + b, 0);

  return (
    <section id="budget" className="py-20 px-6" style={{ background: "linear-gradient(180deg, #fdf5f0 0%, #fff 100%)" }}>
      <SectionTitle title="AI Budget Planner" sub="Plan Smart" />
      <div className="max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {answers.length < quizSteps.length ? (
            <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex justify-between text-sm text-gray-400 mb-4">
                <span>Step {step + 1} of {quizSteps.length}</span>
                <span>{Math.round(((step + 1) / quizSteps.length) * 100)}%</span>
              </div>
              <div className="w-full bg-blush rounded-full h-2 mb-6"><div className="bg-gold h-2 rounded-full transition-all" style={{ width: `${((step + 1) / quizSteps.length) * 100}%` }} /></div>
              <h3 className="text-xl font-bold mb-6">{quizSteps[step].q}</h3>
              <div className="grid gap-3">
                {quizSteps[step].opts.map((o) => (
                  <button key={o} onClick={() => pick(o)} className="text-left p-4 rounded-xl border-2 border-blush hover:border-gold hover:bg-blush-light transition-all">
                    {o}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : !showResult ? (
            <motion.form key="email" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} onSubmit={submit} className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <h3 className="text-xl font-bold mb-4">Almost there! Get your budget breakdown</h3>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full p-4 border-2 border-blush rounded-xl mb-4 focus:border-gold outline-none" />
              <button type="submit" className="w-full py-4 bg-gold text-white rounded-xl text-lg hover:bg-gold-dark transition-all">
                ✨ Generate My Budget
              </button>
            </motion.form>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold mb-2 text-center">Your Estimated Budget</h3>
              <p className="text-center text-gray-500 mb-6">{answers[1]} · {answers[2]} · {answers[0]} guests</p>
              <div className="space-y-3">
                {Object.entries(bd).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center">
                    <span className="capitalize">{k}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-blush rounded-full h-2"><div className="bg-gold h-2 rounded-full" style={{ width: `${(v / total) * 100}%` }} /></div>
                      <span className="font-bold w-20 text-right">${v.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span><span className="text-rose">${total.toLocaleString()}</span>
                </div>
              </div>
              <button onClick={reset} className="mt-6 w-full py-3 border-2 border-gold text-gold rounded-xl hover:bg-gold hover:text-white transition-all">
                Start Over
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ════════════════════════ 3. PACKAGES ════════════════════════ */
const packages = [
  { name: "Intimate", price: "$8,888", pax: "≤ 50 Guests", features: ["Dedicated Coordinator", "Venue Sourcing", "Basic Décor Setup", "Day-of Coordination", "Vendor Recommendations"], gradient: "linear-gradient(135deg, #fdf5f0, #f8e8e0)" },
  { name: "Classic", price: "$18,888", pax: "≤ 150 Guests", features: ["Everything in Intimate", "Full Event Design", "Custom Florals", "Photography Coordination", "Timeline Management", "Guest Management"], gradient: "linear-gradient(135deg, #f7e7ce, #f8e8e0)", popular: true },
  { name: "Grand", price: "$38,888", pax: "≤ 300 Guests", features: ["Everything in Classic", "Luxury Venue Access", "Premium Décor & Styling", "Multi-day Coordination", "Entertainment Booking", "Honeymoon Planning", "VIP Concierge"], gradient: "linear-gradient(135deg, #e8d48b, #c9a84c)" },
];

function Packages() {
  return (
    <section id="packages" className="py-20 px-6">
      <SectionTitle title="Wedding Packages" sub="Tailored For You" />
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {packages.map((p, i) => (
          <FadeIn key={p.name} delay={i * 0.15}>
            <div className={`relative rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 ${p.popular ? "ring-2 ring-gold" : ""}`} style={{ background: p.gradient }}>
              {p.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-white px-4 py-1 rounded-full text-sm">Most Popular</div>}
              <h3 className="text-2xl font-bold mb-1">{p.name}</h3>
              <p className="text-gray-500 mb-4">{p.pax}</p>
              <div className="text-4xl font-bold text-rose mb-6">{p.price}</div>
              <ul className="text-left space-y-2 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2"><span className="text-gold mt-1">✓</span>{f}</li>
                ))}
              </ul>
              <a href="#booking" className="block w-full py-3 border-2 border-rose text-rose rounded-xl hover:bg-rose hover:text-white transition-all">
                Get Started
              </a>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════ 4. PORTFOLIO ════════════════════════ */
const portfolioItems = [
  { title: "Sarah & James", style: "Garden", gradient: "linear-gradient(135deg, #a8e6cf, #88d8a8)" },
  { title: "Michelle & David", style: "Ballroom", gradient: "linear-gradient(135deg, #f7e7ce, #c9a84c)" },
  { title: "Rachel & Kevin", style: "Beach", gradient: "linear-gradient(135deg, #87ceeb, #4db8d5)" },
  { title: "Priya & Arjun", style: "Rooftop", gradient: "linear-gradient(135deg, #ffb6c1, #d4837d)" },
  { title: "Wei Ling & Jun", style: "Garden", gradient: "linear-gradient(135deg, #c8e6c9, #a5d6a7)" },
  { title: "Amanda & Chris", style: "Ballroom", gradient: "linear-gradient(135deg, #f0e68c, #daa520)" },
];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const styles = ["All", "Garden", "Ballroom", "Beach", "Rooftop"];
  const filtered = filter === "All" ? portfolioItems : portfolioItems.filter((p) => p.style === filter);

  return (
    <section id="portfolio" className="py-20 px-6 bg-white">
      <SectionTitle title="Our Portfolio" sub="Love Stories" />
      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        {styles.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-5 py-2 rounded-full text-sm transition-all ${filter === s ? "bg-gold text-white" : "bg-blush text-gray-600 hover:bg-blush-dark hover:text-white"}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map((p) => (
            <motion.div key={p.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group cursor-pointer">
              <div className="h-56 flex items-center justify-center text-white text-lg font-bold" style={{ background: p.gradient }}>
                📷 {p.style} Wedding
              </div>
              <div className="p-4 bg-white">
                <h4 className="font-bold text-lg">{p.title}</h4>
                <p className="text-sm text-gray-500">{p.style} · Singapore</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ════════════════════════ 5. VENDOR NETWORK ════════════════════════ */
const vendors = [
  { cat: "Venue", count: 24, icon: "🏛️", gradient: "linear-gradient(135deg, #fdf5f0, #f7e7ce)" },
  { cat: "Catering", count: 18, icon: "🍽️", gradient: "linear-gradient(135deg, #fff3e0, #ffe0b2)" },
  { cat: "Photography", count: 15, icon: "📸", gradient: "linear-gradient(135deg, #e8eaf6, #c5cae9)" },
  { cat: "Florals", count: 12, icon: "💐", gradient: "linear-gradient(135deg, #fce4ec, #f8bbd0)" },
  { cat: "Bridal", count: 20, icon: "👗", gradient: "linear-gradient(135deg, #f3e5f5, #e1bee7)" },
  { cat: "Entertainment", count: 10, icon: "🎵", gradient: "linear-gradient(135deg, #e0f7fa, #b2ebf2)" },
];

function VendorNetwork() {
  return (
    <section id="vendors" className="py-20 px-6">
      <SectionTitle title="Trusted Vendor Network" sub="Our Partners" />
      <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((v, i) => (
          <FadeIn key={v.cat} delay={i * 0.1}>
            <div className="rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" style={{ background: v.gradient }}>
              <div className="text-5xl mb-4">{v.icon}</div>
              <h3 className="text-xl font-bold mb-1">{v.cat}</h3>
              <p className="text-gold font-bold">{v.count} Partners</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════ 6. TESTIMONIALS ════════════════════════ */
const testimonials = [
  { couple: "Joanne & Marcus Tan", text: "Bliss Weddings made our garden wedding at Hort Park absolutely magical. Every detail was perfect — from the floral arch to the surprise fireworks. Our 120 guests couldn't stop raving!", style: "Garden", guests: 120, rating: 5 },
  { couple: "Aisha & Rizwan", text: "Planning a 250-guest ballroom wedding felt overwhelming until we found Bliss. Their AI budget tool helped us allocate wisely and their coordination on the day was flawless.", style: "Ballroom", guests: 250, rating: 5 },
  { couple: "Cheryl & Wei Jie", text: "We wanted an intimate Sentosa beach ceremony with just 40 of our closest. Bliss understood our vision perfectly. It was dreamy, stress-free, and under budget!", style: "Beach", guests: 40, rating: 5 },
];

function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white">
      <SectionTitle title="Love Stories" sub="Testimonials" />
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <FadeIn key={t.couple} delay={i * 0.15}>
            <div className="bg-blush-light rounded-2xl p-8 shadow-lg">
              <div className="text-gold text-2xl mb-3">{"★".repeat(t.rating)}</div>
              <p className="text-gray-700 mb-4 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="border-t border-blush-dark/20 pt-4">
                <p className="font-bold">{t.couple}</p>
                <p className="text-sm text-gray-500">{t.style} · {t.guests} Guests</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ════════════════════════ 7. BOOKING FORM ════════════════════════ */
function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="booking" className="py-20 px-6" style={{ background: "linear-gradient(180deg, #fff 0%, #fdf5f0 100%)" }}>
      <SectionTitle title="Book Your Free Consultation" sub="Let's Begin" />
      <div className="max-w-2xl mx-auto">
        {submitted ? (
          <FadeIn>
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-5xl mb-4">💍</div>
              <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
              <p className="text-gray-600">We&apos;ll be in touch within 24 hours to schedule your consultation.</p>
            </div>
          </FadeIn>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white rounded-2xl shadow-lg p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Partner 1 Name" className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none" />
              <input required placeholder="Partner 2 Name" className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required type="tel" placeholder="Phone Number" className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none" />
              <input required type="email" placeholder="Email Address" className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required type="date" className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none" />
              <input required type="number" placeholder="Estimated Guest Count" className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <select required className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none bg-white">
                <option value="">Budget Range</option>
                <option>$20K – $40K</option><option>$40K – $60K</option><option>$60K – $80K</option><option>$80K – $120K</option><option>$120K+</option>
              </select>
              <select required className="p-4 border-2 border-blush rounded-xl focus:border-gold outline-none bg-white">
                <option value="">Style Preference</option>
                <option>Garden / Outdoor</option><option>Hotel Ballroom</option><option>Beach / Resort</option><option>Rooftop</option><option>Restaurant / Intimate</option>
              </select>
            </div>
            <button type="submit" className="w-full py-4 bg-rose text-white rounded-xl text-lg font-bold hover:bg-rose-dark transition-all shadow-lg">
              💌 Request Consultation
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ════════════════════════ 8. AI CHATBOT ════════════════════════ */
const chatResponses: Record<string, string> = {
  package: "We offer 3 packages:\n\n💐 Intimate ($8,888) — up to 50 guests\n🌸 Classic ($18,888) — up to 150 guests\n✨ Grand ($38,888) — up to 300 guests\n\nEach includes a dedicated coordinator and full planning support!",
  vendor: "We work with 99+ trusted vendors across Singapore — venues, caterers, photographers, florists, bridal boutiques and entertainers. I can recommend the perfect match for your style and budget!",
  timeline: "Typical planning timeline:\n\n📅 12 months — Book venue & photographer\n📅 9 months — Choose bridal & décor\n📅 6 months — Invitations & menu\n📅 3 months — Final fittings & rehearsal\n📅 1 month — Confirmations & seating",
  budget: "Budget tips from our AI:\n\n💡 Allocate 40% to venue + catering\n💡 Book on weekdays for 20-30% savings\n💡 Prioritize what matters most to you\n💡 Keep a 10% buffer for surprises\n\nTry our AI Budget Planner above!",
};

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([
    { from: "grace", text: "Hi! I'm Grace, your AI wedding assistant 💍\n\nI can help with:\n• Package details\n• Vendor recommendations\n• Timeline planning\n• Budget tips\n\nWhat would you like to know?" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const q = input.toLowerCase();
    setMessages((m) => [...m, { from: "user", text: input }]);
    setInput("");
    const key = Object.keys(chatResponses).find((k) => q.includes(k)) || "";
    const reply = chatResponses[key] || "That's a great question! For personalized advice, I'd recommend booking a free consultation with our team. They'll craft the perfect plan for your dream day! 💐";
    setTimeout(() => setMessages((m) => [...m, { from: "grace", text: reply }]), 600);
  };

  return (
    <>
      <motion.button onClick={() => setOpen(!open)} className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-rose text-white rounded-full shadow-xl flex items-center justify-center text-2xl hover:bg-rose-dark transition-all" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        {open ? "✕" : "💬"}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} className="fixed bottom-24 right-6 z-50 w-[350px] max-h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-rose p-4 text-white">
              <h4 className="font-bold text-lg">Grace 💍</h4>
              <p className="text-sm opacity-80">AI Wedding Assistant</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[250px]">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-line ${m.from === "user" ? "bg-gold text-white rounded-br-sm" : "bg-blush-light rounded-bl-sm"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ask Grace anything..." className="flex-1 p-2 border border-blush rounded-xl text-sm outline-none focus:border-gold" />
              <button onClick={send} className="px-4 py-2 bg-gold text-white rounded-xl text-sm hover:bg-gold-dark transition-all">Send</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ════════════════════════ 9. WHATSAPP BUTTON ════════════════════════ */
function WhatsApp() {
  return (
    <motion.a href="https://wa.me/6591234567?text=Hi%20Bliss%20Weddings!%20I'd%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noopener" className="fixed bottom-6 left-6 z-50 w-16 h-16 bg-green-500 text-white rounded-full shadow-xl flex items-center justify-center text-2xl hover:bg-green-600 transition-all" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
    </motion.a>
  );
}

/* ════════════════════════ 10. FOOTER ════════════════════════ */
function Footer() {
  return (
    <footer className="bg-[#3d2c2c] text-white/80 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-3">Bliss Weddings SG <span className="text-gold">幸福婚礼</span></h3>
            <p className="text-sm leading-relaxed">Singapore&apos;s premier AI-powered wedding planner. Crafting unforgettable celebrations since 2020.</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <a href="#packages" className="block hover:text-gold transition-colors">Packages</a>
              <a href="#portfolio" className="block hover:text-gold transition-colors">Portfolio</a>
              <a href="#vendors" className="block hover:text-gold transition-colors">Vendors</a>
              <a href="#booking" className="block hover:text-gold transition-colors">Book Consultation</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>📍 1 Raffles Place, Singapore 048616</p>
              <p>📞 +65 9123 4567</p>
              <p>✉️ hello@blissweddings.sg</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6 text-sm opacity-60">
            <span className="border border-white/20 px-3 py-1 rounded">Featured In</span>
            <span>Her World</span>
            <span>Tatler</span>
            <span>Honeybrides</span>
          </div>
          <a href="https://ionicx.ai" target="_blank" rel="noopener" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm transition-all">
            ⚡ Powered by <span className="font-bold text-gold">IonicX AI</span>
          </a>
        </div>
        <p className="text-center text-xs mt-8 opacity-40">© 2025 Bliss Weddings SG. All rights reserved. Demo website by IonicX AI.</p>
      </div>
    </footer>
  );
}

/* ════════════════════════ NAV ════════════════════════ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  if (typeof window !== "undefined") {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useState(() => {
      const handler = () => setScrolled(window.scrollY > 50);
      window.addEventListener("scroll", handler);
      return () => window.removeEventListener("scroll", handler);
    });
  }
  return (
    <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <a href="#" className="text-xl font-bold"><span className="text-rose">Bliss</span> <span className="text-gold">Weddings</span></a>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <a href="#budget" className="hover:text-gold transition-colors">Budget Planner</a>
          <a href="#packages" className="hover:text-gold transition-colors">Packages</a>
          <a href="#portfolio" className="hover:text-gold transition-colors">Portfolio</a>
          <a href="#vendors" className="hover:text-gold transition-colors">Vendors</a>
          <a href="#booking" className="px-5 py-2 bg-rose text-white rounded-full hover:bg-rose-dark transition-all text-sm">Book Now</a>
        </div>
      </div>
    </motion.nav>
  );
}

/* ════════════════════════ PAGE ════════════════════════ */
export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <BudgetPlanner />
      <Packages />
      <Portfolio />
      <VendorNetwork />
      <Testimonials />
      <BookingForm />
      <Footer />
      <Chatbot />
      <WhatsApp />
    </>
  );
}
