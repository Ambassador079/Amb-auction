// import { useState, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
// import { useAuth } from "../context/AuthContext";
// import {
//   pageTransition,
//   staggerContainer,
//   staggerItem,
// } from "../animations/variants";

// // ── Hidden demo panel — tiny blended trigger ──────────────────────────────────
// const DEMO_ACCOUNTS = [
//   {
//     name: "Amara Diallo",
//     role: "Collector",
//     email: "amara@ambassador.art",
//     pw: "amara123",
//   },
//   {
//     name: "Chidi Okonkwo",
//     role: "Artist",
//     email: "chidi@ambassador.art",
//     pw: "chidi123",
//   },
//   {
//     name: "Fatima Koné",
//     role: "Collector",
//     email: "fatima@ambassador.art",
//     pw: "fatima123",
//   },
//   {
//     name: "Kwame Asante",
//     role: "Artist",
//     email: "kwame@ambassador.art",
//     pw: "kwame123",
//   },
// ];

// function DemoPanel({ onFill }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div className="mt-4 flex justify-end">
//       {/* Tiny invisible-ish dot — only visible if you know to look */}
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         title="Demo accounts"
//         className="w-2 h-2 rounded-full bg-ink/10 hover:bg-cobalt-300 transition-colors"
//         aria-label="Toggle demo accounts"
//       />
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -8, scale: 0.95 }}
//             className="absolute right-0 mt-4 w-64 bg-white border border-cobalt-100 rounded-2xl shadow-xl overflow-hidden z-20 p-3"
//           >
//             <p className="text-[9px] font-bold uppercase tracking-widest text-cobalt-500 px-1 mb-2">
//               Demo — click to auto-fill
//             </p>
//             <div className="space-y-1">
//               {DEMO_ACCOUNTS.map((u) => (
//                 <button
//                   key={u.email}
//                   type="button"
//                   onClick={() => {
//                     onFill(u.email, u.pw);
//                     setOpen(false);
//                   }}
//                   className="w-full text-left px-3 py-2 rounded-xl hover:bg-cobalt-50 transition-all flex items-center gap-3"
//                 >
//                   <div className="w-7 h-7 rounded-lg bg-cobalt-100 flex items-center justify-center text-[10px] font-bold text-cobalt-600 shrink-0">
//                     {u.name.charAt(0)}
//                   </div>
//                   <div>
//                     <p className="text-xs font-semibold text-ink">{u.name}</p>
//                     <p className="text-[9px] text-ink/40">
//                       {u.role} · {u.pw}
//                     </p>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// const SLIDESHOW_IMAGES = [
//   {
//     src: "https://images.unsplash.com/photo-1620510625142-b45ba7b1b7b7?w=900&h=1100&fit=crop",
//     quote: "Africa's heritage belongs to those who cherish it.",
//   },
//   {
//     src: "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=900&h=1100&fit=crop",
//     quote: "Every piece carries a story. Be the one who preserves it.",
//   },
//   {
//     src: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900&h=1100&fit=crop",
//     quote: "Art is the mirror of a civilization's soul.",
//   },
//   {
//     src: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=900&h=1100&fit=crop",
//     quote: "Own a piece of the continent's creative renaissance.",
//   },
//   {
//     src: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=900&h=1100&fit=crop",
//     quote: "Where culture meets commerce, legacy is born.",
//   },
// ];

// function SlideshowPanel() {
//   const [idx, setIdx] = useState(0);
//   const [visible, setVisible] = useState(true);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setVisible(false);
//       setTimeout(() => {
//         setIdx((i) => (i + 1) % SLIDESHOW_IMAGES.length);
//         setVisible(true);
//       }, 500);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   const slide = SLIDESHOW_IMAGES[idx];

//   return (
//     <div className="hidden md:block relative overflow-hidden bg-ink">
//       {/* Image with fade */}
//       <motion.img
//         key={idx}
//         src={slide.src}
//         alt=""
//         initial={{ opacity: 0, scale: 1.04 }}
//         animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 1.04 }}
//         transition={{ duration: 0.6, ease: "easeInOut" }}
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-br from-cobalt-900/75 via-ink/50 to-ink/80" />

//       {/* Dot indicators */}
//       <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
//         {SLIDESHOW_IMAGES.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => {
//               setVisible(false);
//               setTimeout(() => {
//                 setIdx(i);
//                 setVisible(true);
//               }, 300);
//             }}
//             className={`rounded-full transition-all duration-300 ${i === idx ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"}`}
//           />
//         ))}
//       </div>

//       {/* Text content */}
//       <div className="absolute inset-0 flex flex-col items-start justify-end p-14 z-10">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={idx}
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -12 }}
//             transition={{ duration: 0.5, delay: 0.2 }}
//           >
//             <p className="font-display text-3xl text-white leading-tight mb-4 max-w-sm italic">
//               "{slide.quote}"
//             </p>
//             <p className="text-white/40 text-sm">
//               — Ambassador founding principle
//             </p>
//           </motion.div>
//         </AnimatePresence>
//         <div className="flex items-center gap-2 mt-8">
//           <ShieldCheck size={14} className="text-cobalt-400" />
//           <p className="text-white/50 text-xs">
//             3,400+ authenticated works from 47 countries
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function AuthLayout({ children }) {
//   return (
//     <div className="min-h-screen grid md:grid-cols-2">
//       {/* Left — white-to-blue gradient */}
//       <div
//         className="flex flex-col justify-center px-8 md:px-16 py-20"
//         style={{
//           background:
//             "linear-gradient(145deg, #ffffff 0%, #eff6ff 45%, #dbeafe 100%)",
//         }}
//       >
//         <Link to="/" className="flex items-center gap-2.5 mb-14">
//           <div className="w-9 h-9 bg-cobalt-600 rounded-xl flex items-center justify-center shadow-lg shadow-cobalt-600/30">
//             <span className="font-display text-white text-sm font-semibold">
//               AмB
//             </span>
//           </div>
//           <span className="font-display text-xl text-ink">Ambassador</span>
//         </Link>
//         {children}
//       </div>
//       {/* Right — animated slideshow */}
//       <SlideshowPanel />
//     </div>
//   );
// }

// export function LoginPage() {
//   const [showPw, setShowPw] = useState(false);
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = location.state?.from?.pathname || "/";

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setTimeout(() => {
//       const ok = login(form.email, form.password);
//       if (ok) {
//         navigate(from, { replace: true });
//       } else {
//         setError("Invalid email or password. Please try again.");
//         setLoading(false);
//       }
//     }, 800);
//   };

//   return (
//     <motion.div {...pageTransition}>
//       <AuthLayout>
//         <motion.div
//           variants={staggerContainer}
//           initial="initial"
//           animate="animate"
//           className="max-w-sm relative"
//         >
//           <motion.div variants={staggerItem}>
//             <p className="section-label mb-2">Welcome back</p>
//             <h1 className="font-display text-3xl text-ink mb-1">Sign in</h1>
//             <p className="text-ink/50 text-sm mb-8">
//               New here?{" "}
//               <Link
//                 to="/register"
//                 state={location.state}
//                 className="text-cobalt-600 hover:underline font-medium"
//               >
//                 Create a free account
//               </Link>
//             </p>
//           </motion.div>
//           <motion.form
//             variants={staggerItem}
//             onSubmit={handleSubmit}
//             className="space-y-4"
//           >
//             <div>
//               <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 required
//                 value={form.email}
//                 onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 placeholder="you@example.com"
//                 className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
//               />
//             </div>
//             <div>
//               <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPw ? "text" : "password"}
//                   required
//                   value={form.password}
//                   onChange={(e) =>
//                     setForm({ ...form, password: e.target.value })
//                   }
//                   placeholder="••••••••"
//                   className="w-full border border-ink/10 rounded-xl px-4 py-3.5 pr-12 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPw(!showPw)}
//                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink/60"
//                 >
//                   {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
//                 </button>
//               </div>
//               <div className="flex justify-end mt-1.5">
//                 <a href="#" className="text-xs text-cobalt-600 hover:underline">
//                   Forgot password?
//                 </a>
//               </div>
//             </div>
//             {error && (
//               <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
//                 {error}
//               </p>
//             )}
//             <motion.button
//               type="submit"
//               disabled={loading}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="btn-primary w-full justify-center py-4 rounded-xl font-bold text-sm mt-2 disabled:opacity-60"
//             >
//               {loading ? (
//                 "Signing in…"
//               ) : (
//                 <>
//                   <ArrowRight size={15} /> Sign In
//                 </>
//               )}
//             </motion.button>
//           </motion.form>
//           {/* Hidden demo panel — tiny dot trigger, invisible to casual visitors */}
//           <DemoPanel onFill={(email, pw) => setForm({ email, password: pw })} />
//           <motion.div variants={staggerItem} className="mt-4 space-y-3">
//             <div className="flex items-center gap-3">
//               <div className="flex-1 h-px bg-ink/8" />
//               <span className="text-xs text-ink/30">or</span>
//               <div className="flex-1 h-px bg-ink/8" />
//             </div>
//             <button className="w-full border border-ink/10 rounded-xl py-3.5 flex items-center justify-center gap-3 text-sm font-medium hover:bg-ivory transition-colors">
//               <svg width="18" height="18" viewBox="0 0 18 18">
//                 <path
//                   d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
//                   fill="#4285F4"
//                 />
//                 <path
//                   d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
//                   fill="#34A853"
//                 />
//                 <path
//                   d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
//                   fill="#FBBC05"
//                 />
//                 <path
//                   d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
//                   fill="#EA4335"
//                 />
//               </svg>
//               Continue with Google
//             </button>
//           </motion.div>
//         </motion.div>
//       </AuthLayout>
//     </motion.div>
//   );
// }

// export function RegisterPage() {
//   const [showPw, setShowPw] = useState(false);
//   const [role, setRole] = useState("buyer");
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const { register } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = location.state?.from?.pathname || "/";

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setTimeout(() => {
//       register({
//         name: `${form.firstName} ${form.lastName}`,
//         email: form.email,
//         role,
//       });
//       navigate(from, { replace: true });
//     }, 900);
//   };

//   return (
//     <motion.div {...pageTransition}>
//       <AuthLayout>
//         <motion.div
//           variants={staggerContainer}
//           initial="initial"
//           animate="animate"
//           className="max-w-sm relative"
//         >
//           <motion.div variants={staggerItem}>
//             <p className="section-label mb-2">Get started</p>
//             <h1 className="font-display text-3xl text-ink mb-1">
//               Create account
//             </h1>
//             <p className="text-ink/50 text-sm mb-6">
//               Already have one?{" "}
//               <Link
//                 to="/login"
//                 state={location.state}
//                 className="text-cobalt-600 hover:underline font-medium"
//               >
//                 Sign in
//               </Link>
//             </p>
//           </motion.div>
//           <motion.div variants={staggerItem} className="mb-5">
//             <p className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest mb-2">
//               I am a
//             </p>
//             <div className="grid grid-cols-2 gap-2">
//               {[
//                 { value: "buyer", label: "🛍️ Collector" },
//                 { value: "artist", label: "🎨 Artist" },
//               ].map((opt) => (
//                 <button
//                   key={opt.value}
//                   onClick={() => setRole(opt.value)}
//                   className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
//                     role === opt.value
//                       ? "border-cobalt-600 bg-cobalt-50 text-cobalt-700"
//                       : "border-ink/10 text-ink/60 hover:border-ink/20"
//                   }`}
//                 >
//                   {opt.label}
//                 </button>
//               ))}
//             </div>
//           </motion.div>
//           <motion.form
//             variants={staggerItem}
//             onSubmit={handleSubmit}
//             className="space-y-4"
//           >
//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
//                   First Name
//                 </label>
//                 <input
//                   required
//                   value={form.firstName}
//                   onChange={(e) =>
//                     setForm({ ...form, firstName: e.target.value })
//                   }
//                   placeholder="Amara"
//                   className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
//                 />
//               </div>
//               <div>
//                 <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
//                   Last Name
//                 </label>
//                 <input
//                   required
//                   value={form.lastName}
//                   onChange={(e) =>
//                     setForm({ ...form, lastName: e.target.value })
//                   }
//                   placeholder="Diallo"
//                   className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 required
//                 value={form.email}
//                 onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 placeholder="you@example.com"
//                 className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
//               />
//             </div>
//             <div>
//               <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPw ? "text" : "password"}
//                   required
//                   value={form.password}
//                   onChange={(e) =>
//                     setForm({ ...form, password: e.target.value })
//                   }
//                   placeholder="Min. 8 characters"
//                   className="w-full border border-ink/10 rounded-xl px-4 py-3.5 pr-12 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPw(!showPw)}
//                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink/60"
//                 >
//                   {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
//                 </button>
//               </div>
//             </div>
//             <p className="text-xs text-ink/35">
//               By creating an account you agree to our{" "}
//               <a href="#" className="underline">
//                 Terms
//               </a>{" "}
//               and{" "}
//               <a href="#" className="underline">
//                 Privacy Policy
//               </a>
//               .
//             </p>
//             <motion.button
//               type="submit"
//               disabled={loading}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="btn-primary w-full justify-center py-4 rounded-xl font-bold text-sm disabled:opacity-60"
//             >
//               {loading ? (
//                 "Creating account…"
//               ) : (
//                 <>
//                   <ArrowRight size={15} /> Create Account
//                 </>
//               )}
//             </motion.button>
//           </motion.form>
//         </motion.div>
//       </AuthLayout>
//     </motion.div>
//   );
// }

import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import {
  pageTransition,
  staggerContainer,
  staggerItem,
} from "../animations/variants";

// ── Demo accounts panel (tiny dot trigger) ────────────────────
const DEMO_ACCOUNTS = [
  {
    name: "Amara Diallo",
    role: "Collector",
    email: "amara@ambassador.art",
    pw: "amara123",
  },
  {
    name: "Chidi Okonkwo",
    role: "Artist",
    email: "chidi@ambassador.art",
    pw: "chidi123",
  },
  {
    name: "Fatima Koné",
    role: "Collector",
    email: "fatima@ambassador.art",
    pw: "fatima123",
  },
  {
    name: "Kwame Asante",
    role: "Artist",
    email: "kwame@ambassador.art",
    pw: "kwame123",
  },
];

function DemoPanel({ onFill }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4 flex justify-end relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        title="Demo accounts"
        className="w-2 h-2 rounded-full bg-ink/10 hover:bg-cobalt-300 transition-colors"
      />
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            className="absolute right-0 top-6 w-64 bg-white border border-cobalt-100 rounded-2xl shadow-xl z-20 p-3"
          >
            <p className="text-[9px] font-bold uppercase tracking-widest text-cobalt-500 px-1 mb-2">
              Demo — click to fill
            </p>
            <div className="space-y-1">
              {DEMO_ACCOUNTS.map((u) => (
                <button
                  key={u.email}
                  type="button"
                  onClick={() => {
                    onFill(u.email, u.pw);
                    setOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-cobalt-50 transition-all flex items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-lg bg-cobalt-100 flex items-center justify-center text-[10px] font-bold text-cobalt-600 shrink-0">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-ink">{u.name}</p>
                    <p className="text-[9px] text-ink/40">
                      {u.role} · {u.pw}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Slideshow right panel ─────────────────────────────────────
const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1620510625142-b45ba7b1b7b7?w=900&h=1100&fit=crop",
    quote: "Africa's heritage belongs to those who cherish it.",
  },
  {
    src: "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=900&h=1100&fit=crop",
    quote: "Every piece carries a story. Be the one who preserves it.",
  },
  {
    src: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900&h=1100&fit=crop",
    quote: "Art is the mirror of a civilization's soul.",
  },
  {
    src: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=900&h=1100&fit=crop",
    quote: "Own a piece of the continent's creative renaissance.",
  },
  {
    src: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=900&h=1100&fit=crop",
    quote: "Where culture meets commerce, legacy is born.",
  },
];

function SlideshowPanel() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[idx];
  return (
    <div className="hidden md:block relative overflow-hidden bg-ink">
      <AnimatePresence mode="wait">
        <motion.img
          key={idx}
          src={slide.src}
          alt=""
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-br from-cobalt-900/75 via-ink/40 to-ink/80" />
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`rounded-full transition-all duration-300 ${i === idx ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"}`}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex flex-col items-start justify-end p-14 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <p className="font-display text-3xl text-white leading-tight mb-3 max-w-sm italic">
              "{slide.quote}"
            </p>
            <p className="text-white/40 text-sm">
              — Ambassador founding principle
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2 mt-8">
          <ShieldCheck size={14} className="text-cobalt-400" />
          <p className="text-white/50 text-xs">
            3,400+ authenticated works from 47 countries
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Layout wrapper ────────────────────────────────────────────
function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div
        className="flex flex-col justify-center px-8 md:px-16 py-20"
        style={{
          background:
            "linear-gradient(145deg, #ffffff 0%, #eff6ff 45%, #dbeafe 100%)",
        }}
      >
        <Link to="/" className="flex items-center gap-2.5 mb-14">
          <div className="w-9 h-9 bg-cobalt-600 rounded-xl flex items-center justify-center shadow-lg shadow-cobalt-600/30">
            <span className="font-display text-white text-sm font-semibold">
              Aм
            </span>
          </div>
          <span className="font-display text-xl text-ink">Ambassador</span>
        </Link>
        {children}
      </div>
      <SlideshowPanel />
    </div>
  );
}

// ── Google sign-in button ─────────────────────────────────────
function GoogleButton({ label }) {
  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  };
  return (
    <button
      type="button"
      onClick={handleGoogle}
      className="w-full border border-ink/10 rounded-xl py-3.5 flex items-center justify-center gap-3 text-sm font-medium hover:bg-white/80 hover:border-cobalt-200 transition-all"
    >
      <svg width="18" height="18" viewBox="0 0 18 18">
        <path
          d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
          fill="#4285F4"
        />
        <path
          d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
          fill="#34A853"
        />
        <path
          d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
          fill="#FBBC05"
        />
        <path
          d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
          fill="#EA4335"
        />
      </svg>
      {label}
    </button>
  );
}

// ── Divider ───────────────────────────────────────────────────
function Divider() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-ink/8" />
      <span className="text-xs text-ink/30">or</span>
      <div className="flex-1 h-px bg-ink/8" />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// LOGIN PAGE
// ═══════════════════════════════════════════════════════════════
export function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const ok = await login(form.email, form.password);
    if (ok) {
      navigate(from, { replace: true });
    } else {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    }
  };

  return (
    <motion.div {...pageTransition}>
      <AuthLayout>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-sm w-full"
        >
          <motion.div variants={staggerItem}>
            <p className="section-label mb-2">Welcome back</p>
            <h1 className="font-display text-3xl text-ink mb-1">Sign in</h1>
            <p className="text-ink/50 text-sm mb-8">
              New here?{" "}
              <Link
                to="/register"
                state={location.state}
                className="text-cobalt-600 hover:underline font-medium"
              >
                Create a free account
              </Link>
            </p>
          </motion.div>

          <motion.div variants={staggerItem} className="mb-5">
            <GoogleButton label="Continue with Google" />
          </motion.div>

          <motion.div variants={staggerItem} className="mb-5">
            <Divider />
          </motion.div>

          <motion.form
            variants={staggerItem}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full border border-ink/10 rounded-xl px-4 py-3.5 pr-12 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink/60"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="flex justify-end mt-1.5">
                <button
                  type="button"
                  onClick={async () => {
                    const email = form.email;
                    if (!email) {
                      setError(
                        "Enter your email first, then click Forgot password.",
                      );
                      return;
                    }
                    await supabase.auth.resetPasswordForEmail(email, {
                      redirectTo: `${window.location.origin}/reset-password`,
                    });
                    setError("");
                    alert(`Password reset link sent to ${email}`);
                  }}
                  className="text-xs text-cobalt-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center py-4 rounded-xl font-bold text-sm disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeOpacity="0.3"
                    />
                    <path
                      d="M12 2a10 10 0 0 1 10 10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>{" "}
                  Signing in…
                </span>
              ) : (
                <>
                  <ArrowRight size={15} /> Sign In
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Hidden demo dot */}
          <DemoPanel onFill={(email, pw) => setForm({ email, password: pw })} />
        </motion.div>
      </AuthLayout>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// REGISTER PAGE
// ═══════════════════════════════════════════════════════════════
export function RegisterPage() {
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState("buyer");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setError("");
    const result = await register({
      name: `${form.firstName} ${form.lastName}`.trim(),
      email: form.email,
      password: form.password,
      role,
    });
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <motion.div {...pageTransition}>
      <AuthLayout>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-sm w-full"
        >
          <motion.div variants={staggerItem}>
            <p className="section-label mb-2">Get started</p>
            <h1 className="font-display text-3xl text-ink mb-1">
              Create account
            </h1>
            <p className="text-ink/50 text-sm mb-6">
              Already have one?{" "}
              <Link
                to="/login"
                state={location.state}
                className="text-cobalt-600 hover:underline font-medium"
              >
                Sign in
              </Link>
            </p>
          </motion.div>

          <motion.div variants={staggerItem} className="mb-5">
            <GoogleButton label="Sign up with Google" />
          </motion.div>

          <motion.div variants={staggerItem} className="mb-5">
            <Divider />
          </motion.div>

          {/* Role picker */}
          <motion.div variants={staggerItem} className="mb-5">
            <p className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest mb-2">
              I am a
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "buyer", label: "🛍️ Collector" },
                { value: "artist", label: "🎨 Artist" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRole(opt.value)}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                    role === opt.value
                      ? "border-cobalt-600 bg-cobalt-50 text-cobalt-700"
                      : "border-ink/10 text-ink/60 hover:border-ink/20"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.form
            variants={staggerItem}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
                  First Name
                </label>
                <input
                  required
                  value={form.firstName}
                  onChange={(e) =>
                    setForm({ ...form, firstName: e.target.value })
                  }
                  placeholder="Amara"
                  className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
                  Last Name
                </label>
                <input
                  required
                  value={form.lastName}
                  onChange={(e) =>
                    setForm({ ...form, lastName: e.target.value })
                  }
                  placeholder="Diallo"
                  className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full border border-ink/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-ink/40 font-semibold uppercase tracking-widest block mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Min. 6 characters"
                  className="w-full border border-ink/10 rounded-xl px-4 py-3.5 pr-12 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink/60"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <p className="text-xs text-ink/35">
              By creating an account you agree to our{" "}
              <a href="#" className="underline">
                Terms
              </a>{" "}
              and{" "}
              <a href="#" className="underline">
                Privacy Policy
              </a>
              .
            </p>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full justify-center py-4 rounded-xl font-bold text-sm disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeOpacity="0.3"
                    />
                    <path
                      d="M12 2a10 10 0 0 1 10 10"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>{" "}
                  Creating account…
                </span>
              ) : (
                <>
                  <ArrowRight size={15} /> Create Account
                </>
              )}
            </motion.button>
          </motion.form>
        </motion.div>
      </AuthLayout>
    </motion.div>
  );
}
