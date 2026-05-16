import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import {
  staggerContainer,
  staggerItem,
  fadeUp,
} from "../../animations/variants";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-ivory">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-cobalt-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[100px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#0A0A0F 1px, transparent 1px), linear-gradient(90deg, #0A0A0F 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-32 pb-20 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-7"
          >
            <motion.div variants={staggerItem}>
              <span className="section-label flex items-center gap-2">
                <span className="live-dot" />
                Live Auctions in Progress
              </span>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="display-heading text-5xl md:text-6xl lg:text-7xl text-ink"
            >
              Where <span className="italic text-cobalt-600">Africa's</span>
              <br />
              heritage finds
              <br />
              new custodians
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="text-base text-ink/55 leading-relaxed max-w-md font-body"
            >
              Authenticated antiques, sacred objects, and contemporary African
              art — bid, buy, and connect with the continent's foremost
              creators.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                to="/auctions"
                className="btn-primary text-base px-7 py-4 rounded-full"
              >
                Explore Auctions <ArrowRight size={16} />
              </Link>
              <button className="btn-ghost flex items-center gap-2.5 text-base px-5 py-4">
                <div className="w-9 h-9 bg-ink rounded-full flex items-center justify-center">
                  <Play size={12} fill="white" className="ml-0.5" />
                </div>
                Watch how it works
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={staggerItem}
              className="flex items-center gap-8 pt-4 border-t border-ink/8"
            >
              {[
                { value: "3,400+", label: "Authenticated works" },
                { value: "₦2.1B+", label: "Total traded" },
                { value: "47", label: "Countries reached" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display text-2xl text-ink">{value}</p>
                  <p className="text-xs text-ink/40 mt-0.5">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — featured art mosaic */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid grid-cols-2 gap-3"
          >
            <motion.div
              className="col-span-2 rounded-2xl overflow-hidden aspect-[16/9] shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
              whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
            >
              <img
                src="src/assets/artworks/oya.png"
                alt="Featured artwork"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent flex items-end p-5">
                <div>
                  <p className="text-white/70 text-xs mb-1 font-medium">
                    Live · 23 bids
                  </p>
                  <p className="font-display text-xl text-white">
                    Oya Goddess of Storm
                  </p>
                  <p className="text-white/80 font-mono text-sm mt-0.5">
                    Current: ₦2.85M
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="rounded-2xl overflow-hidden aspect-square shadow-lg"
              whileHover={{ scale: 1.03, transition: { duration: 0.4 } }}
            >
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
                alt="Art 2"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              className="rounded-2xl overflow-hidden aspect-square shadow-lg"
              whileHover={{ scale: 1.03, transition: { duration: 0.4 } }}
            >
              <img
                src="https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=400&h=400&fit=crop"
                alt="Art 3"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5, type: "spring" }}
              className="absolute -bottom-4 -left-4 glass rounded-xl p-3 shadow-xl"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-sm">
                  ✓
                </div>
                <div>
                  <p className="text-[10px] text-ink/40 uppercase tracking-wider">
                    Just Verified
                  </p>
                  <p className="text-xs font-semibold text-ink">
                    Dan Forest Mask
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
