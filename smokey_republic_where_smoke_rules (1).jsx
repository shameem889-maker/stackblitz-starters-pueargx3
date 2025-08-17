import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MapPin, Clock, ChevronRight, ArrowUpRight, Instagram, Facebook, Twitter } from "lucide-react";

const LOGO = "/mnt/data/smokey-logo-256.png";

const ITEMS = [
  {
    id: "breakfast",
    title: "Breakfast Stack",
    category: "Breakfast",
    desc: "Smoked bacon, fried egg, cheddar on toasted brioche.",
    price: 8.5,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-eggs.mp4",
    poster: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "burgers",
    title: "Smokey Burger",
    category: "Burgers",
    desc: "Double smash, onion jam, pickles, house sauce.",
    price: 11.9,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-burger.mp4",
    poster: "https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "steak",
    title: "Char Ribeye",
    category: "Steaks",
    desc: "350g ribeye, herb butter, flaky salt.",
    price: 22.0,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-steak.mp4",
    poster: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "rice-bowl",
    title: "Smoked Rice Bowl",
    category: "Bowls",
    desc: "Charred chicken, jasmine rice, pickled veg, sesame.",
    price: 10.5,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-rice-bowl.mp4",
    poster: "https://images.unsplash.com/photo-1542444459-db63c9f034d3?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "fries",
    title: "Loaded Fries",
    category: "Sides",
    desc: "Smokey spice, cheese rain, scallions.",
    price: 5.9,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-fries.mp4",
    poster: "https://images.unsplash.com/photo-1541592553160-82008b127ccb?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "fries-bowl",
    title: "Fries Bowl",
    category: "Bowls",
    desc: "Fries mountain, pulled beef, BBQ glaze.",
    price: 9.5,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-fries-bowl.mp4",
    poster: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "wings",
    title: "Sticky Wings",
    category: "Wings",
    desc: "Honey-chipotle glaze, sesame crunch.",
    price: 9.9,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-wings.mp4",
    poster: "https://images.unsplash.com/photo-1604909052743-94e838986d09?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "grills",
    title: "BBQ Grill Mix",
    category: "Grills",
    desc: "Sausage, chicken, steak bites, peppers.",
    price: 18.9,
    video: "https://storage.googleapis.com/creativelabs-public/videos/food-grill.mp4",
    poster: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1200&auto=format&fit=crop"
  }
];

const CATS = ["All", "Breakfast", "Burgers", "Steaks", "Bowls", "Sides", "Wings", "Grills"];

function useMeasure(ref) {
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setBounds(entry.contentRect);
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref]);
  return bounds;
}

function SmokeBG() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black" />
      <div className="absolute -left-1/4 top-1/3 size-[80vmax] rounded-full blur-3xl opacity-40 bg-gradient-to-br from-amber-600/20 via-rose-600/10 to-fuchsia-600/10" />
      <div className="absolute inset-0 mix-blend-screen opacity-40">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-b from-zinc-200/30 to-zinc-50/5 blur-3xl animate-smoke"
            style={{
              width: `${18 + (i % 6) * 8}rem`,
              height: `${18 + (i % 5) * 8}rem`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${-Math.random() * 15}s`,
              animationDuration: `${20 + Math.random() * 20}s`,
              filter: `blur(${6 + (i % 5) * 2}px)`
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Nav() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <>
      <motion.div style={{ width }} className="fixed top-0 left-0 h-1 bg-amber-500 z-50" />
      <div className="fixed top-2 left-1/2 -translate-x-1/2 z-40 w-[min(1100px,92vw)]">
        <div className="backdrop-blur-md bg-zinc-900/60 border border-white/10 shadow-lg rounded-2xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center rounded-xl bg-amber-500/15 p-1.5">
              <img src={LOGO} alt="Smokey Republic logo" className="h-7 w-7 object-contain" loading="eager" decoding="async"/>
            </span>
            <div className="leading-tight">
              <p className="text-white font-semibold tracking-wide">Smokey Republic</p>
              <p className="text-xs text-white/60">where smoke rules</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#menu" className="hover:text-white transition">Menu</a>
            <a href="#specials" className="hover:text-white transition">Specials</a>
            <a href="#gallery" className="hover:text-white transition">Gallery</a>
            <a href="#southwoodford" className="hover:text-white transition">South Woodford</a>
            <a href="#visit" className="hover:text-white transition">Visit</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
          <a href="#menu" className="group inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-white transition">
            Order Now <ChevronRight className="size-4 transition group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </>
  );
}

function Hero() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "-20vh"]);
  return (
    <section id="home" ref={container} className="relative min-h-[90vh] flex items-center justify-center">
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-b-[3rem] border-b border-white/10">
        <video
          className="h-full w-full object-cover opacity-40"
          src="https://storage.googleapis.com/creativelabs-public/videos/smoke-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black" />
      </div>

      <motion.div style={{ y }} className="relative z-10 text-center px-6 w-[min(1100px,92vw)]">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white flex flex-col items-center gap-4"
        >
          <img src={LOGO} alt="Smokey Republic logo" className="h-20 w-20 md:h-24 md:w-24 mx-auto drop-shadow"/>
          <span>Smokey Republic</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-4 text-lg md:text-2xl text-white/80"
        >
          where smoke rules
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center"
        >
          <a href="#menu" className="px-6 py-3 rounded-2xl bg-amber-500 text-black font-semibold shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition active:translate-y-px">
            Explore the Menu
          </a>
          <a href="#visit" className="px-6 py-3 rounded-2xl border border-white/15 text-white hover:bg-white/10 transition">
            Visit Us <ArrowUpRight className="inline-block ml-1 size-4" />
          </a>
        </motion.div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-[13px]">
          {["Wood-fired grills", "All-day Breakfast", "Signature Wings", "Bowls & Sides", "Catering"].map((t) => (
            <span key={t} className="px-3 py-1 rounded-full border border-white/10 text-white/70 backdrop-blur bg-white/5">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
      <SmokeBG />
    </section>
  );
}

function Chip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm backdrop-blur transition ${
        active
          ? "bg-amber-500 text-black border-amber-400 shadow shadow-amber-500/30"
          : "text-white/80 border-white/10 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

function MenuCard({ item }) {
  const ref = useRef(null);
  const [isIn, setIsIn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setIsIn(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isIn ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <video
          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
          src={item.video}
          poster={item.poster}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute left-3 top-3 text-xs px-2 py-1 rounded-full bg-black/60 border border-white/10 text-white/80">
          {item.category}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="text-sm text-white/70 mt-1">{item.desc}</p>
          </div>
          <div className="shrink-0 text-amber-400 font-semibold">£{item.price.toFixed(2)}</div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button className="text-sm text-amber-300 hover:text-white transition">Add to order</button>
          <button className="text-sm text-white/60 hover:text-white transition">Details</button>
        </div>
      </div>
    </motion.div>
  );
}

function SignatureScroller() {
  const trackRef = useRef(null);
  const { width } = useMeasure(trackRef);
  const doubled = useMemo(() => [...ITEMS, ...ITEMS], []);

  return (
    <section className="py-16">
      <div className="w-[min(1100px,92vw)] mx-auto">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Signature Smoke</h2>
          <p className="text-white/60 text-sm">Drag to explore</p>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{ left: -width, right: 0 }}
            className="flex gap-4 p-4 cursor-grab active:cursor-grabbing"
          >
            {doubled.map((it, i) => (
              <div key={`${it.id}-${i}`} className="w-[280px] shrink-0">
                <MenuCard item={it} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? ITEMS : ITEMS.filter((i) => i.category === cat);
  return (
    <section id="menu" className="py-20">
      <div className="w-[min(1100px,92vw)] mx-auto">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Menu</h2>
          <a href="#contact" className="text-amber-300 hover:text-white text-sm transition">Catering & events →</a>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {CATS.map((c) => (
            <Chip key={c} active={c === cat} onClick={() => setCat(c)}>{c}</Chip>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((it) => (
            <MenuCard key={it.id} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Specials() {
  return (
    <section id="specials" className="py-20">
      <div className="w-[min(1100px,92vw)] mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Weekly Specials</h2>
          <span className="text-white/60 text-sm">Updated every Monday</span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[{
            name: "Burger & Fries Combo",
            copy: "Smokey Burger + Loaded Fries + drink.",
            price: "£13.50",
          },{
            name: "Wing Wednesday",
            copy: "12 sticky wings with any glaze.",
            price: "£10.00",
          },{
            name: "Steak Night",
            copy: "Ribeye + 2 sides after 5pm.",
            price: "£20.00",
          }].map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ rotateX: 12, opacity: 0, y: 20 }}
              whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-6"
            >
              <div className="absolute -top-10 -right-10 size-40 rounded-full bg-amber-500/20 blur-2xl" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{s.name}</h3>
                  <p className="text-white/70 mt-1">{s.copy}</p>
                </div>
                <div className="text-2xl font-extrabold text-amber-400">{s.price}</div>
              </div>
              <button className="mt-5 inline-flex items-center gap-1 text-sm text-amber-300 hover:text-white transition">
                Add to order <ChevronRight className="size-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const media = [
    "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550547660-81f1c0953cc2?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516684544521-f86e64778b98?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1606756790138-261d2b21cd6a?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop",
  ];
  return (
    <section id="gallery" className="py-20">
      <div className="w-[min(1100px,92vw)] mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-8">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {media.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="overflow-hidden rounded-3xl border border-white/10">
              {i % 3 === 1 ? (
                <video src="https://storage.googleapis.com/creativelabs-public/videos/food-sizzle.mp4" autoPlay muted loop playsInline className="h-48 w-full object-cover" />
              ) : (
                <img src={m} alt="Smokey dish" className="h-48 w-full object-cover" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SouthWoodford() {
  return (
    <section id="southwoodford" className="py-20">
      <div className="w-[min(1100px,92vw)] mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">South Woodford Guide</h2>
          <span className="text-white/60 text-sm">Local history • Landmarks • Tips</span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 p-6 bg-white/5 backdrop-blur">
            <h3 className="text-xl font-semibold text-white">History</h3>
            <ul className="mt-3 space-y-2 text-white/80 text-sm list-disc list-inside">
              <li>Part of the London Borough of Redbridge; historically within the parish of Woodford in Essex.</li>
              <li>Growth accelerated with the railway in the 19th century and later the Central line.</li>
              <li>Adjacent to ancient Epping Forest, a protected public open space.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 p-6 bg-white/5 backdrop-blur">
            <h3 className="text-xl font-semibold text-white">Landmarks & Culture</h3>
            <ul className="mt-3 space-y-2 text-white/80 text-sm list-disc list-inside">
              <li>South Woodford Underground station (Zone 4) on the Central line; fully step-free since 2019.</li>
              <li>Snaresbrook Crown Court and Eagle Pond nearby, in a Grade II listed Victorian complex.</li>
              <li>Redbridge Drama Centre in Churchfields runs classes and performances year-round.</li>
              <li>Monthly street market on George Lane with food, crafts and produce.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 p-6 bg-white/5 backdrop-blur">
            <h3 className="text-xl font-semibold text-white">Good to Know</h3>
            <ul className="mt-3 space-y-2 text-white/80 text-sm list-disc list-inside">
              <li>Quick links to the West End and the City via the Central line.</li>
              <li>Green escapes: woodland trails and cycling routes in Epping Forest.</li>
              <li>George Lane is the main high street with independents, cafés and the cinema in the area.</li>
              <li>Neighbouring spots: Wanstead, Snaresbrook and Woodford Green are a short walk or bus ride.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="py-20">
      <div className="w-[min(1100px,92vw)] mx-auto grid md:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-3xl border border-white/10 p-6 bg-white/5 backdrop-blur flex flex-col">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Visit Us</h2>
          <div className="space-y-3 text-white/80 text-sm">
            <p className="flex items-center gap-2"><MapPin className="size-4 text-amber-400" /> 123 Smokey Lane, London, UK</p>
            <p className="flex items-center gap-2"><Phone className="size-4 text-amber-400" /> +44 20 7946 0999</p>
            <p className="flex items-center gap-2"><Clock className="size-4 text-amber-400" /> Mon–Sun: 8:00–22:00</p>
          </div>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl border border-white/15 text-sm text-white hover:bg-white/10 transition">Book a table <ChevronRight className="size-4" /></a>
          <div className="mt-6 rounded-2xl overflow-hidden border border-white/10 bg-black/40 h-64">
            <div className="h-full w-full grid place-items-center text-white/60 text-sm">Map placeholder</div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 p-6 bg-gradient-to-br from-amber-500/10 to-white/5 backdrop-blur">
          <h3 className="text-xl font-semibold text-white">Host Your Next Event</h3>
          <p className="text-white/70 mt-2">Private hire, office catering, and pop-up grills. Tell us your plan and we'll bring the heat.</p>
          <ul className="mt-4 space-y-2 text-white/80 text-sm list-disc list-inside">
            <li>Custom menus for 10–200 guests</li>
            <li>Vegetarian & gluten-free options</li>
            <li>On-site grills & live carving</li>
          </ul>
          <a href="#contact" className="mt-6 inline-flex items-center gap-1 text-amber-300 hover:text-white transition">Plan an event <ChevronRight className="size-4" /></a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="w-[min(1100px,92vw)] mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Get in Touch</h2>
          <p className="text-white/70 mt-2">Questions, bookings, or catering — drop us a message and we'll get back fast.</p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="p-2 rounded-xl border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition"><Instagram className="size-5" /></a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-xl border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition"><Facebook className="size-5" /></a>
            <a href="#" aria-label="Twitter" className="p-2 rounded-xl border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition"><Twitter className="size-5" /></a>
          </div>
        </div>
        <form className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6 grid grid-cols-1 gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Name" className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/40" />
            <input required type="email" placeholder="Email" className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/40" />
          </div>
          <input placeholder="Phone (optional)" className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/40" />
          <textarea required rows={4} placeholder="Message" className="px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/40" />
          <button className="justify-self-start px-6 py-3 rounded-2xl bg-amber-500 text-black font-semibold shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition active:translate-y-px">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="w-[min(1100px,92vw)] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
        <p>© {new Date().getFullYear()} Smokey Republic — where smoke rules.</p>
        <nav className="flex gap-5">
          <a href="#menu" className="hover:text-white transition">Menu</a>
          <a href="#southwoodford" className="hover:text-white transition">South Woodford</a>
          <a href="#visit" className="hover:text-white transition">Visit</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
      </div>
    </footer>
  );
}

export default function SmokeyRepublic() {
  useEffect(() => {
    document.title = "Smokey Republic — where smoke rules";
  }, []);
  return (
    <main className="min-h-screen text-white bg-black selection:bg-amber-500/40 selection:text-white">
      <Nav />
      <Hero />
      <SignatureScroller />
      <Menu />
      <Specials />
      <Gallery />
      <SouthWoodford />
      <Visit />
      <Contact />
      <Footer />
      <style>{`
        @keyframes smoke {
          0% { transform: translateY(20%) scale(1); opacity: .15; }
          50% { transform: translateY(-10%) scale(1.2); opacity: .25; }
          100% { transform: translateY(-40%) scale(1.4); opacity: .05; }
        }
        .animate-smoke { animation-name: smoke; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
      `}</style>
    </main>
  );
}
