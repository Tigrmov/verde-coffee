"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowRight, Award, Bean, CalendarDays, Check, ChevronLeft, ChevronRight,
  Clock3, Coffee, Facebook, Instagram, Leaf, Mail, MapPin, Menu as MenuIcon,
  Phone, Quote, Send, Sparkles, Star, Twitter, Users, X,
} from "lucide-react";
import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";

const navLinks = ["Home", "Menu", "About", "Gallery", "Reviews", "Contact"];

const featured = [
  { name: "Velvet Cortado", note: "Single-origin espresso, textured milk, cacao finish", price: "$6.50", rating: "4.9", image: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=900&q=85" },
  { name: "Pistachio Cloud", note: "Roasted pistachio, double espresso, sea-salt cream", price: "$8.00", rating: "5.0", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85" },
  { name: "Verde Tonic", note: "Washed Ethiopian espresso, tonic, fresh rosemary", price: "$7.50", rating: "4.8", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85" },
];

const menuItems = [
  { category: "Espresso", name: "House Espresso", note: "Chocolate · Praline · Cherry", price: "$4.00" },
  { category: "Espresso", name: "Long Black", note: "Double shot · Filtered water", price: "$4.50" },
  { category: "Cappuccino", name: "Classic Cappuccino", note: "Espresso · Silky milk · Cacao", price: "$5.50" },
  { category: "Cappuccino", name: "Maple Cappuccino", note: "Dark maple · Cinnamon · Milk", price: "$6.50" },
  { category: "Latte", name: "Madagascan Vanilla", note: "Real vanilla · Espresso · Milk", price: "$6.50" },
  { category: "Latte", name: "Honey Oat Latte", note: "Wildflower honey · Oat milk", price: "$7.00" },
  { category: "Signature Drinks", name: "Verde No. 7", note: "Pistachio · Orange blossom · Salt", price: "$8.00" },
  { category: "Signature Drinks", name: "Black Sesame Einspänner", note: "Cold cream · Sesame · Espresso", price: "$8.50" },
  { category: "Cold Brew", name: "Nitro Reserve", note: "18-hour steep · Velvet finish", price: "$6.50" },
  { category: "Cold Brew", name: "Citrus Cold Brew", note: "Bergamot · Tonic · Cold brew", price: "$7.00" },
  { category: "Desserts", name: "Olive Oil Cake", note: "Lemon · Rosemary sugar", price: "$7.50" },
  { category: "Desserts", name: "Espresso Tiramisu", note: "Mascarpone · House espresso", price: "$9.00" },
];

const categories = ["Espresso", "Cappuccino", "Latte", "Signature Drinks", "Cold Brew", "Desserts"];

const gallery = [
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85", alt: "Pour-over coffee being prepared", tall: true },
  { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85", alt: "Warm interior of Verde Coffee", tall: false },
  { src: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=1000&q=85", alt: "Coffee cup with latte art", tall: false },
  { src: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=1000&q=85", alt: "Guests gathering in a cafe", tall: true },
  { src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=85", alt: "Fresh roasted coffee beans", tall: false },
  { src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=85", alt: "Barista pouring steamed milk", tall: false },
];

const reviews = [
  { quote: "Verde has the rare kind of atmosphere that makes an ordinary Tuesday feel considered. The coffee is exceptional, but it’s the care that brings me back.", name: "Sofia Bennett", role: "Creative Director", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
  { quote: "Beautiful space, warm people, and easily the most balanced espresso in the city. Their seasonal menu always manages to surprise without trying too hard.", name: "Marcus Chen", role: "Architect", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
  { quote: "My weekend ritual. The baristas remember your name, the light is perfect, and the pistachio cloud is genuinely worth crossing town for.", name: "Elena Moretti", role: "Food Writer", photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] as const } },
};

function SectionHeading({ eyebrow, title, copy, center = false }: { eyebrow: string; title: string; copy?: string; center?: boolean }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className="eyebrow"><span />{eyebrow}<span /></p>
      <h2 className="section-title">{title}</h2>
      {copy && <p className="mt-5 text-base leading-8 text-muted md:text-lg">{copy}</p>}
    </motion.div>
  );
}

function MagneticButton({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 14 });
  const springY = useSpring(y, { stiffness: 180, damping: 14 });
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * .18);
    y.set((event.clientY - rect.top - rect.height / 2) * .18);
  };
  return (
    <motion.a href={href} aria-label={typeof children === "string" ? children : undefined} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x: springX, y: springY }} className={`button ${secondary ? "button-secondary" : "button-primary"}`}>
      {children}<ArrowRight size={17} aria-hidden="true" />
    </motion.a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      const current = navLinks.map((item) => ({ item, el: document.getElementById(item.toLowerCase()) })).filter((x) => x.el).reverse().find((x) => (x.el?.getBoundingClientRect().top ?? 0) <= 160);
      if (current) setActive(current.item);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }} className={`nav-wrap ${scrolled ? "nav-scrolled" : ""}`}>
      <nav aria-label="Main navigation" className="container flex h-20 items-center justify-between">
        <a href="#home" className="logo" aria-label="Verde Coffee home"><span className="logo-mark"><Leaf size={18} /></span><span>VERDE<small>COFFEE</small></span></a>
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => <a key={link} href={`#${link.toLowerCase()}`} className={`nav-link ${active === link ? "active" : ""}`}>{link}</a>)}
        </div>
        <a href="#reservation" className="nav-cta hidden sm:inline-flex">Book a table <ArrowRight size={15} /></a>
        <button type="button" onClick={() => setOpen(!open)} className="menu-button lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <MenuIcon />}</button>
      </nav>
      <AnimatePresence>
        {open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mobile-menu">
          <div className="container py-5">{navLinks.map((link, i) => <motion.a initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .05 }} key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}<ArrowRight size={17} /></motion.a>)}</div>
        </motion.div>}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, .75], [1, 0]);
  return (
    <section id="home" ref={ref} className="hero">
      <motion.div className="absolute inset-0" style={{ y: imageY }}><Image src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=2200&q=90" alt="Intimate interior of Verde Coffee" fill priority sizes="100vw" className="object-cover" /></motion.div>
      <div className="hero-overlay" />
      <div className="grain" />
      {[{ l: "8%", t: "31%", r: -26 }, { l: "88%", t: "26%", r: 32 }, { l: "82%", t: "74%", r: -15 }].map((bean, i) => <motion.div key={i} className="floating-bean" style={{ left: bean.l, top: bean.t, rotate: bean.r }} animate={{ y: [0, -14, 0], rotate: [bean.r, bean.r + 8, bean.r] }} transition={{ duration: 4.5 + i, repeat: Infinity, ease: "easeInOut" }}><Bean /></motion.div>)}
      <motion.div style={{ y: contentY, opacity }} className="container relative z-10 flex min-h-screen items-center pb-20 pt-28">
        <div className="max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 }} className="hero-kicker"><Sparkles size={14} /> SPECIALTY COFFEE · EST. 2014</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48, duration: .9, ease: [0.22, 1, 0.36, 1] }}>Crafted Coffee.<br /><em>Exceptional Moments.</em></motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .68, duration: .7 }} className="hero-copy">From carefully sourced beans to the final pour, every detail is an invitation to slow down and savor what matters.</motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .82 }} className="mt-9 flex flex-wrap gap-4"><MagneticButton href="#menu">Explore menu</MagneticButton><MagneticButton href="#reservation" secondary>Reserve table</MagneticButton></motion.div>
        </div>
      </motion.div>
      <a href="#featured" aria-label="Scroll to featured drinks" className="scroll-cue"><span>SCROLL TO DISCOVER</span><span className="scroll-line"><ArrowDown size={16} /></span></a>
    </section>
  );
}

function Featured() {
  return <section id="featured" className="section featured-section"><div className="container"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><SectionHeading eyebrow="Barista’s selection" title="A few current favorites." copy="Thoughtful ingredients, precise technique, and a little Verde character in every cup." /><a href="#menu" className="text-link">View full menu <ArrowRight size={16} /></a></div><motion.div variants={{ visible: { transition: { staggerChildren: .12 } } }} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .18 }} className="mt-12 grid gap-5 lg:grid-cols-3">{featured.map((drink, i) => <motion.article variants={fadeUp} key={drink.name} className="drink-card group"><div className="drink-image"><Image src={drink.image} alt={drink.name} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" /><div className="card-number">0{i + 1}</div><div className="rating"><Star size={13} fill="currentColor" /> {drink.rating}</div></div><div className="p-6 md:p-7"><div className="flex items-start justify-between gap-4"><h3>{drink.name}</h3><span className="price">{drink.price}</span></div><p>{drink.note}</p><div className="mt-6 flex items-center justify-between"><span className="available"><span /> Available today</span><button aria-label={`Add ${drink.name} to order`} className="round-button"><ArrowRight size={17} /></button></div></div></motion.article>)}</motion.div></div></section>;
}

function About() {
  const stats = [["12", "Years experience"], ["40+", "Coffee varieties"], ["15k", "Happy customers"], ["4.9", "Average rating"]];
  return <section id="about" className="section overflow-hidden"><div className="container grid items-center gap-14 lg:grid-cols-[1.03fr_.97fr] lg:gap-24"><motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .8 }} className="about-image"><Image src="https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?auto=format&fit=crop&w=1400&q=85" alt="Verde barista carefully preparing coffee" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /><div className="origin-tag"><Bean size={22} /><span><small>THIS MONTH’S ORIGIN</small>Guji, Ethiopia · 2,100m</span></div></motion.div><div><SectionHeading eyebrow="Our philosophy" title="Coffee, with a deeper sense of place." /><motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="mt-7 leading-8 text-muted">VERDE began with a simple conviction: excellent coffee should feel welcoming, never intimidating. We work directly with mindful producers and roast in small batches to let every origin speak clearly.</p><p className="mt-4 leading-8 text-muted">Our spaces are designed around the same idea—natural, unhurried, and deeply considered. Come for the coffee. Stay for how it makes the day feel.</p><div className="stats-grid">{stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><a href="#contact" className="text-link mt-8 inline-flex">Discover our story <ArrowRight size={16} /></a></motion.div></div></div></section>;
}

function MenuSection() {
  const [active, setActive] = useState("Espresso");
  return <section id="menu" className="section menu-section"><div className="container"><SectionHeading eyebrow="The menu" title="Made with intention." copy="Familiar favorites and seasonal curiosities, crafted with our house-roasted beans." center /><div className="category-scroll" role="tablist" aria-label="Menu categories">{categories.map((cat) => <button key={cat} role="tab" aria-selected={active === cat} onClick={() => setActive(cat)} className={active === cat ? "active" : ""}>{cat}</button>)}</div><div className="menu-panel"><AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3 }} className="grid md:grid-cols-2">{menuItems.filter((item) => item.category === active).map((item) => <article className="menu-item" key={item.name}><div className="menu-icon"><Coffee size={21} /></div><div className="min-w-0 flex-1"><div className="flex items-baseline gap-3"><h3>{item.name}</h3><span className="dot-leader" /><strong>{item.price}</strong></div><p>{item.note}</p></div></article>)}</motion.div></AnimatePresence><div className="menu-note"><Leaf size={16} /> Plant-based milk available at no extra charge. Ask about our rotating single origin.</div></div></div></section>;
}

function Gallery() {
  return <section id="gallery" className="section"><div className="container"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionHeading eyebrow="Inside Verde" title="Made for slow moments." /><p className="max-w-sm text-sm leading-7 text-muted">A glimpse into the people, details, and daily rituals that make our space feel like yours.</p></div><div className="gallery-grid">{gallery.map((image, i) => <motion.figure initial={{ opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .2 }} transition={{ delay: (i % 3) * .1, duration: .65 }} key={image.src} className={image.tall ? "tall" : ""}><Image src={image.src} alt={image.alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" /><div className="gallery-overlay"><span>VERDE / 0{i + 1}</span><ArrowRight size={18} /></div></motion.figure>)}</div></div></section>;
}

function Reviews() {
  const [index, setIndex] = useState(0);
  useEffect(() => { const timer = setInterval(() => setIndex((i) => (i + 1) % reviews.length), 6500); return () => clearInterval(timer); }, []);
  const review = reviews[index];
  return <section id="reviews" className="section reviews-section"><div className="container"><SectionHeading eyebrow="Guest notes" title="Loved by our regulars." center /><div className="review-stage"><div className="quote-mark"><Quote /></div><AnimatePresence mode="wait"><motion.article key={index} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .5 }} className="review-card"><div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</div><blockquote>“{review.quote}”</blockquote><div className="reviewer"><Image src={review.photo} alt={review.name} width={52} height={52} /><div><strong>{review.name}</strong><span>{review.role}</span></div></div></motion.article></AnimatePresence><div className="review-controls"><button onClick={() => setIndex((index - 1 + reviews.length) % reviews.length)} aria-label="Previous review"><ChevronLeft /></button><span>{String(index + 1).padStart(2, "0")} <i /> {String(reviews.length).padStart(2, "0")}</span><button onClick={() => setIndex((index + 1) % reviews.length)} aria-label="Next review"><ChevronRight /></button></div></div></div></section>;
}

function WhyUs() {
  const features = [{ icon: Bean, title: "Fresh roasted beans", copy: "Roasted in small batches each week for clarity and exceptional freshness." }, { icon: Leaf, title: "Organic ingredients", copy: "Clean, traceable ingredients chosen with equal care for taste and planet." }, { icon: Award, title: "Award-winning baristas", copy: "Skilled craftspeople who bring precision, curiosity, and warmth to every cup." }, { icon: Users, title: "A place to belong", copy: "Considered spaces made for conversation, creativity, and a quieter pace." }];
  return <section className="section"><div className="container"><SectionHeading eyebrow="The Verde difference" title="Care in every detail." center /><motion.div variants={{ visible: { transition: { staggerChildren: .1 } } }} initial="hidden" whileInView="visible" viewport={{ once: true }} className="feature-grid">{features.map(({ icon: Icon, title, copy }, i) => <motion.article variants={fadeUp} key={title}><span className="feature-number">0{i + 1}</span><div className="feature-icon"><Icon /></div><h3>{title}</h3><p>{copy}</p></motion.article>)}</motion.div></div></section>;
}

function Reservation() {
  return <section id="reservation" className="reservation-section"><div className="reservation-bg"><Image src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2000&q=85" alt="Cozy evening at Verde Coffee" fill sizes="100vw" className="object-cover" /></div><div className="reservation-overlay" /><motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="container relative z-10 text-center"><p className="eyebrow justify-center"><span />YOUR TABLE IS WAITING<span /></p><h2>Some moments deserve<br /><em>room to linger.</em></h2><p>Join us for slow coffee, thoughtful plates, and good company.</p><MagneticButton href="#contact"><CalendarDays size={17} /> Reserve your table</MagneticButton></motion.div></section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return <section id="contact" className="section contact-section"><div className="container"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><SectionHeading eyebrow="Come say hello" title="Find your new favorite corner." copy="Whether it’s your morning ritual or an afternoon pause, there’s always a seat for you at Verde." /><div className="contact-list"><a href="https://maps.google.com" target="_blank" rel="noreferrer"><MapPin /><span><small>VISIT US</small>27 Garden Lane, Portland, OR</span></a><a href="tel:+15035550147"><Phone /><span><small>CALL US</small>+1 (503) 555-0147</span></a><a href="mailto:hello@verdecoffee.com"><Mail /><span><small>WRITE TO US</small>hello@verdecoffee.com</span></a><div><Clock3 /><span><small>OPENING HOURS</small>Mon–Fri 7am–7pm · Weekends 8am–8pm</span></div></div></div><div className="map-card"><div className="map-pattern" aria-label="Map showing Verde Coffee at 27 Garden Lane"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><div className="map-pin"><span><MapPin size={23} fill="currentColor" /></span><strong>VERDE COFFEE</strong><small>27 Garden Lane</small></div></div><form onSubmit={submit} className="contact-form"><div><p>Stay in the loop.</p><span>Seasonal drops, coffee notes, no noise.</span></div>{sent ? <div className="form-success"><Check size={17} /> You’re on the list.</div> : <label><span className="sr-only">Email address</span><input type="email" required placeholder="Email address" aria-label="Email address for newsletter" /><button aria-label="Subscribe to newsletter"><Send size={17} /></button></label>}</form></div></div></div></section>;
}

function Footer() {
  return <footer><div className="container"><div className="footer-top"><a href="#home" className="logo"><span className="logo-mark"><Leaf size={18} /></span><span>VERDE<small>COFFEE</small></span></a><p>Specialty coffee.<br />Genuinely shared.</p><div className="socials"><a href="#" aria-label="Instagram"><Instagram /></a><a href="#" aria-label="Facebook"><Facebook /></a><a href="#" aria-label="Twitter"><Twitter /></a></div></div><div className="footer-bottom"><span>© 2026 VERDE COFFEE. ALL RIGHTS RESERVED.</span><div><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Accessibility</a></div><a href="#home">BACK TO TOP <ArrowDown className="rotate-180" size={14} /></a></div></div></footer>;
}

export default function CoffeeExperience() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1250); return () => clearTimeout(t); }, []);
  return <><AnimatePresence>{loading && <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: .55 }}><motion.div initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }}><Leaf /><span>VERDE</span><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, ease: "easeInOut" }} /></motion.div></motion.div>}</AnimatePresence><Navbar /><main><Hero /><Featured /><About /><MenuSection /><Gallery /><Reviews /><WhyUs /><Reservation /><Contact /></main><Footer /></>;
}
