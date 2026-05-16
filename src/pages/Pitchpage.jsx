import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Shield,
  TrendingUp,
  Users,
  Zap,
  Award,
  ArrowRight,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    id: 1,
    label: "The Problem",
    bg: "from-ink to-ink/90",
    content: {
      type: "problem",
      headline: "African Art is Undervalued & Inaccessible",
      points: [
        {
          icon: "💸",
          title: "Market locked out",
          body: "Over 80% of African art sales happen through Western auction houses — artists see a fraction of true value.",
        },
        {
          icon: "🔍",
          title: "No provenance trust",
          body: "Buyers can't verify authenticity. Forgeries cost collectors millions annually across the continent.",
        },
        {
          icon: "🌍",
          title: "Geographic friction",
          body: "A collector in Accra can't easily buy from an artist in Lagos. Cross-border payments are a nightmare.",
        },
        {
          icon: "🎨",
          title: "Artists underpaid",
          body: "No secondary market royalties. Once sold, artists earn nothing from resales — even at 10× markup.",
        },
      ],
    },
  },
  {
    id: 2,
    label: "The Solution",
    bg: "from-cobalt-800 to-cobalt-600",
    content: {
      type: "solution",
      headline: "Ambassador — Africa's Premium Art Marketplace",
      sub: "A live auction and direct-purchase platform purpose-built for African art, connecting verified artists to serious collectors across the continent and beyond.",
      pillars: [
        {
          icon: Shield,
          label: "Authenticated Works",
          desc: "Every artwork verified before listing",
        },
        {
          icon: Globe,
          label: "Pan-African Reach",
          desc: "Buyers and sellers from 47+ countries",
        },
        {
          icon: TrendingUp,
          label: "Live Auctions",
          desc: "Real-time competitive bidding engine",
        },
        {
          icon: Award,
          label: "Artist Royalties",
          desc: "Smart royalty splits on every resale",
        },
      ],
    },
  },
  {
    id: 3,
    label: "How It Works",
    bg: "from-slate-800 to-slate-700",
    content: {
      type: "steps",
      headline: "Simple for Artists. Powerful for Collectors.",
      steps: [
        {
          n: "01",
          role: "Artist",
          action:
            "Sign up as an artist, submit works for authentication, set reserve price or fixed price.",
        },
        {
          n: "02",
          role: "Platform",
          action:
            "Ambassador verifies provenance, mints a digital certificate of authenticity, and lists the work.",
        },
        {
          n: "03",
          role: "Collector",
          action:
            "Browse curated works, bid live or buy instantly. Wallet funded directly on-platform.",
        },
        {
          n: "04",
          role: "Everyone",
          action:
            "Artist gets paid instantly. Collector gets authenticated artwork. Platform takes a small commission.",
        },
      ],
    },
  },
  {
    id: 4,
    label: "The Market",
    bg: "from-blue-900 to-cobalt-700",
    content: {
      type: "market",
      headline: "A $1B+ Opportunity Being Ignored",
      stats: [
        {
          value: "$1.2B",
          label: "African art market size (2024)",
          sub: "Growing 18% YoY",
        },
        {
          value: "1.4B",
          label: "People on the continent",
          sub: "Emerging middle class",
        },
        {
          value: "80%",
          label: "Sold via Western intermediaries",
          sub: "Our addressable gap",
        },
        {
          value: "₦0",
          label: "Royalties artists currently earn",
          sub: "On resales — we fix this",
        },
      ],
    },
  },
  {
    id: 5,
    label: "Demo",
    bg: "from-cobalt-700 to-blue-600",
    content: {
      type: "demo",
      headline: "See It Live",
      sub: "The platform you're looking at right now is a working prototype — built in days, not months.",
      features: [
        "Multi-user authentication (Collector & Artist roles)",
        "Live auction countdown with real-time bid simulation",
        "In-app wallet with deposit flow",
        "Artist profile pages with follow & contact",
        "Full checkout and bid history tracking",
        "Fully responsive — mobile to desktop",
      ],
    },
  },
  {
    id: 6,
    label: "The Ask",
    bg: "from-ink to-cobalt-900",
    content: {
      type: "ask",
      headline: "What We Need to Win",
      items: [
        {
          emoji: "🏆",
          title: "Recognition",
          body: "First place validates that Africa's creative economy deserves world-class infrastructure.",
        },
        {
          emoji: "🤝",
          title: "Mentorship",
          body: "Guidance from judges with marketplace, fintech, or African market expertise.",
        },
        {
          emoji: "🚀",
          title: "Network",
          body: "Introductions to art institutions, cultural funds, and angel investors in the ecosystem.",
        },
      ],
      close:
        "African artists deserve a platform built for them — not a Western afterthought. Ambassador is that platform.",
    },
  },
];

function SlideContent({ slide }) {
  const { content } = slide;

  if (content.type === "problem")
    return (
      <div className="flex flex-col h-full justify-center">
        <h2 className="font-display text-3xl md:text-5xl text-white mb-10 max-w-2xl leading-tight">
          {content.headline}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {content.points.map((p) => (
            <div
              key={p.title}
              className="bg-white/8 border border-white/10 rounded-2xl p-5 backdrop-blur-sm"
            >
              <p className="text-2xl mb-2">{p.icon}</p>
              <p className="text-white font-bold text-sm mb-1">{p.title}</p>
              <p className="text-white/50 text-xs leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    );

  if (content.type === "solution")
    return (
      <div className="flex flex-col h-full justify-center">
        <h2 className="font-display text-3xl md:text-5xl text-white mb-3 max-w-2xl leading-tight">
          {content.headline}
        </h2>
        <p className="text-white/50 text-sm leading-relaxed mb-10 max-w-xl">
          {content.sub}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {content.pillars.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="bg-white/10 border border-white/15 rounded-2xl p-5 text-center backdrop-blur-sm"
            >
              <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon size={20} className="text-white" />
              </div>
              <p className="text-white font-bold text-sm mb-1">{label}</p>
              <p className="text-white/50 text-[11px]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    );

  if (content.type === "steps")
    return (
      <div className="flex flex-col h-full justify-center">
        <h2 className="font-display text-3xl md:text-5xl text-white mb-10 max-w-2xl leading-tight">
          {content.headline}
        </h2>
        <div className="space-y-4">
          {content.steps.map((s) => (
            <div
              key={s.n}
              className="flex items-start gap-5 bg-white/8 border border-white/10 rounded-2xl p-5 backdrop-blur-sm"
            >
              <span className="font-display text-3xl text-white/20 shrink-0 leading-none">
                {s.n}
              </span>
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest bg-white/15 text-white/70 px-2.5 py-1 rounded-full mb-1.5">
                  {s.role}
                </span>
                <p className="text-white/80 text-sm leading-relaxed">
                  {s.action}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );

  if (content.type === "market")
    return (
      <div className="flex flex-col h-full justify-center">
        <h2 className="font-display text-3xl md:text-5xl text-white mb-10 max-w-2xl leading-tight">
          {content.headline}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {content.stats.map((s) => (
            <div
              key={s.label}
              className="bg-white/10 border border-white/15 rounded-2xl p-6 backdrop-blur-sm"
            >
              <p className="font-display text-4xl text-white mb-2">{s.value}</p>
              <p className="text-white/60 text-xs font-semibold leading-snug mb-1">
                {s.label}
              </p>
              <p className="text-cobalt-300 text-[10px]">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );

  if (content.type === "demo")
    return (
      <div className="flex flex-col h-full justify-center">
        <h2 className="font-display text-3xl md:text-5xl text-white mb-3">
          {content.headline}
        </h2>
        <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-lg">
          {content.sub}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {content.features.map((f) => (
            <div
              key={f}
              className="flex items-center gap-3 bg-white/8 border border-white/10 rounded-xl px-4 py-3"
            >
              <div className="w-5 h-5 rounded-full bg-cobalt-400/40 flex items-center justify-center shrink-0">
                <Zap size={11} className="text-cobalt-200" />
              </div>
              <p className="text-white/70 text-sm">{f}</p>
            </div>
          ))}
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-white text-cobalt-700 font-bold px-6 py-3 rounded-xl text-sm hover:bg-cobalt-50 transition-all shadow-lg w-fit"
        >
          <ArrowRight size={15} /> Explore Live Demo
        </Link>
      </div>
    );

  if (content.type === "ask")
    return (
      <div className="flex flex-col h-full justify-center">
        <h2 className="font-display text-3xl md:text-5xl text-white mb-8">
          {content.headline}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {content.items.map((item) => (
            <div
              key={item.title}
              className="bg-white/8 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
            >
              <p className="text-3xl mb-3">{item.emoji}</p>
              <p className="text-white font-bold text-sm mb-2">{item.title}</p>
              <p className="text-white/50 text-xs leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <div className="border-l-2 border-cobalt-400 pl-5">
          <p className="text-white/70 text-sm leading-relaxed italic max-w-xl">
            {content.close}
          </p>
        </div>
      </div>
    );

  return null;
}

export default function PitchPage() {
  const [current, setCurrent] = useState(0);
  const total = SLIDES.length;

  const prev = () => setCurrent((i) => Math.max(0, i - 1));
  const next = () => setCurrent((i) => Math.min(total - 1, i + 1));

  const slide = SLIDES[current];

  return (
    <div className="fixed inset-0 z-50 bg-ink flex flex-col">
      {/* Close */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-3">
        <span className="text-white/30 text-xs">
          {current + 1} / {total}
        </span>
        <Link
          to="/"
          className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
        >
          <X size={16} className="text-white" />
        </Link>
      </div>

      {/* Slide tabs */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 hidden md:flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-2 py-1.5">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`px-3 py-1 rounded-full text-[10px] font-semibold transition-all ${i === current ? "bg-white text-ink" : "text-white/40 hover:text-white/70"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`flex-1 bg-gradient-to-br ${slide.bg} flex flex-col`}
        >
          {/* Slide number badge */}
          <div className="px-8 pt-16 md:pt-20 pb-0 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/40 border border-white/10 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-cobalt-400 inline-block" />
              {slide.label}
            </span>
          </div>

          <div className="flex-1 px-8 md:px-16 py-6 overflow-y-auto">
            <SlideContent slide={slide} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav */}
      <div className="flex items-center justify-between px-8 py-4 bg-ink/80 border-t border-white/5 backdrop-blur-sm">
        <button
          onClick={prev}
          disabled={current === 0}
          className="flex items-center gap-2 text-white/50 hover:text-white disabled:opacity-20 transition-colors text-sm font-medium"
        >
          <ChevronLeft size={18} /> Prev
        </button>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all ${i === current ? "w-6 h-2 bg-cobalt-400" : "w-2 h-2 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={current === total - 1}
          className="flex items-center gap-2 text-white/50 hover:text-white disabled:opacity-20 transition-colors text-sm font-medium"
        >
          Next <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
