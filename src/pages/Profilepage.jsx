import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Wallet,
  Shield,
  Edit3,
  Check,
  Camera,
  MapPin,
  Globe,
  Palette,
  Plus,
  X,
  ArrowRight,
  TrendingUp,
  CreditCard,
  Banknote,
  CheckCircle2,
  ImagePlus,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import {
  pageTransition,
  staggerContainer,
  staggerItem,
} from "../animations/variants";

function fmt(n) {
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `₦${(n / 1_000).toFixed(1)}K`;
  return `₦${(n || 0).toLocaleString()}`;
}

// ─── Field — defined OUTSIDE the page component so it never remounts ──────────
function Field({
  label,
  icon: Icon,
  value,
  onChange,
  placeholder,
  type = "text",
  editing,
}) {
  return (
    <div>
      <label className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 flex items-center gap-1.5 mb-1.5">
        {Icon && <Icon size={10} />}
        {label}
      </label>
      {editing ? (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full border border-ink/12 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all bg-white"
        />
      ) : (
        <p
          className={`text-sm ${value ? "text-ink font-medium" : "text-ink/30 italic"}`}
        >
          {value || `No ${label.toLowerCase()} set`}
        </p>
      )}
    </div>
  );
}

// ─── Deposit Modal ────────────────────────────────────────────────────────────
const PRESETS = [500000, 1000000, 2500000, 5000000];
const METHODS = [
  { id: "card", label: "Debit / Credit Card", icon: CreditCard },
  { id: "bank", label: "Bank Transfer", icon: Banknote },
  { id: "ussd", label: "USSD (*737#)", icon: TrendingUp },
];

function DepositModal({ onClose }) {
  const { deposit } = useAuth();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("card");
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);

  const raw = parseInt(amount.replace(/[^0-9]/g, ""), 10) || 0;

  const pick = (v) => setAmount(v.toLocaleString());

  const handleInput = (e) => {
    const digits = e.target.value.replace(/[^0-9]/g, "");
    setAmount(digits ? parseInt(digits, 10).toLocaleString() : "");
  };

  const confirm = () => {
    if (raw < 100) return;
    setBusy(true);
    setTimeout(() => {
      deposit(raw);
      setStep(3);
      setBusy(false);
    }, 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.95 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-br from-cobalt-700 to-cobalt-500 px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-white/60 text-[10px] font-semibold uppercase tracking-widest">
              Ambassador Wallet
            </p>
            <p className="text-white font-display text-xl mt-0.5">
              {step === 3 ? "Deposit Successful!" : "Fund Your Wallet"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center"
          >
            <X size={14} className="text-white" />
          </button>
        </div>

        <div className="p-6">
          {step === 3 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="w-16 h-16 bg-cobalt-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-cobalt-600" />
              </div>
              <p className="font-display text-2xl text-ink mb-1">{fmt(raw)}</p>
              <p className="text-sm text-ink/50 mb-6">
                Added to your wallet successfully
              </p>
              <button
                onClick={onClose}
                className="w-full bg-cobalt-600 hover:bg-cobalt-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-all"
              >
                Done
              </button>
            </motion.div>
          ) : (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 mb-3">
                Select or enter amount
              </p>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    onClick={() => pick(p)}
                    className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                      raw === p
                        ? "border-cobalt-600 bg-cobalt-50 text-cobalt-700"
                        : "border-ink/10 text-ink/60 hover:border-cobalt-300"
                    }`}
                  >
                    {fmt(p)}
                  </button>
                ))}
              </div>
              <div className="relative mb-5">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-ink/40">
                  ₦
                </span>
                <input
                  value={amount}
                  onChange={handleInput}
                  placeholder="Custom amount"
                  className="w-full border border-ink/12 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all"
                />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 mb-3">
                Payment method
              </p>
              <div className="space-y-2 mb-6">
                {METHODS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setMethod(id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm transition-all ${
                      method === id
                        ? "border-cobalt-600 bg-cobalt-50"
                        : "border-ink/10 hover:border-cobalt-200"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${method === id ? "bg-cobalt-600 text-white" : "bg-ink/5 text-ink/40"}`}
                    >
                      <Icon size={15} />
                    </div>
                    <span
                      className={
                        method === id
                          ? "font-semibold text-cobalt-700"
                          : "text-ink/60"
                      }
                    >
                      {label}
                    </span>
                    {method === id && (
                      <Check size={14} className="ml-auto text-cobalt-600" />
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={confirm}
                disabled={raw < 100 || busy}
                className="w-full flex items-center justify-center gap-2 bg-cobalt-600 hover:bg-cobalt-700 disabled:opacity-40 text-white font-bold py-4 rounded-xl text-sm transition-all shadow-lg shadow-cobalt-600/25"
              >
                {busy ? (
                  <span className="flex items-center gap-2">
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
                    </svg>
                    Processing…
                  </span>
                ) : (
                  <>
                    <ArrowRight size={15} /> Deposit{" "}
                    {raw >= 100 ? fmt(raw) : ""}
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Profile Page ─────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  // Editing state — all in one flat object, NOT derived on every render
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [depositOpen, setDeposit] = useState(false);
  const [coverImg, setCover] = useState(null); // data URL for cover preview

  // Form state lives here, updated only on startEdit
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [speciality, setSpeciality] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const isArtist = user.role === "artist";

  const startEdit = () => {
    setName(user.name || "");
    setEmail(user.email || "");
    setBio(user.bio || "");
    setLocation(user.location || "");
    setWebsite(user.website || "");
    setSpeciality(user.speciality || "");
    setEditing(true);
  };

  const cancelEdit = () => setEditing(false);

  const handleSave = () => {
    updateUser({ name, email, bio, location, website, speciality });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  // Cover photo — reads file as data URL and stores in state (preview only)
  const handleCover = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCover(ev.target.result);
    reader.readAsDataURL(file);
  };

  // Avatar photo
  const handleAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => updateUser({ avatar: ev.target.result });
    reader.readAsDataURL(file);
  };

  return (
    <motion.div
      {...pageTransition}
      className="min-h-screen bg-gray-50 pt-24 pb-20"
    >
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-ink/40 mb-7">
          <Link to="/" className="hover:text-cobalt-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-ink/70">My Profile</span>
        </div>

        {/* ── Identity Card ─────────────────────────────────────────── */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="bg-white rounded-3xl border border-black/6 shadow-sm overflow-hidden mb-4"
        >
          {/* Cover banner */}
          <div className="relative h-40 overflow-hidden group">
            {coverImg ? (
              <img
                src={coverImg}
                alt="Cover"
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full bg-gradient-to-br from-cobalt-800 via-cobalt-600 to-blue-400"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 15% 85%, rgba(255,255,255,0.08) 0%, transparent 50%), radial-gradient(circle at 85% 15%, rgba(255,255,255,0.12) 0%, transparent 40%)",
                }}
              />
            )}
            {/* Cover upload overlay */}
            <label className="absolute inset-0 flex items-center justify-center bg-ink/0 group-hover:bg-ink/30 transition-all cursor-pointer">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-white/90 text-ink text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
                <ImagePlus size={13} /> Change Cover Photo
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleCover}
              />
            </label>
            {isArtist && (
              <div className="absolute top-4 right-4 bg-white/15 border border-white/25 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1.5">
                <Palette size={11} className="text-white" />
                <span className="text-white text-[10px] font-semibold uppercase tracking-wider">
                  Artist
                </span>
              </div>
            )}
          </div>

          <div className="px-6 pb-6">
            {/* Avatar + actions row */}
            <div className="flex items-end justify-between -mt-14 mb-6">
              <div className="relative group">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-xl"
                />
                <label className="absolute inset-0 rounded-2xl flex items-center justify-center bg-ink/0 group-hover:bg-ink/40 transition-all cursor-pointer">
                  <Camera
                    size={18}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatar}
                  />
                </label>
              </div>

              <div className="flex items-center gap-2 pb-1">
                {!editing ? (
                  <button
                    onClick={startEdit}
                    className="flex items-center gap-1.5 px-4 py-2 border border-black/12 rounded-full text-sm text-ink/60 hover:border-cobalt-400 hover:text-cobalt-600 transition-all font-medium"
                  >
                    <Edit3 size={13} /> Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      onClick={cancelEdit}
                      className="px-4 py-2 border border-black/12 rounded-full text-sm text-ink/50 hover:bg-gray-50 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-1.5 px-4 py-2 bg-cobalt-600 text-white rounded-full text-sm font-semibold hover:bg-cobalt-700 transition-all shadow-md shadow-cobalt-600/20"
                    >
                      <Check size={13} /> Save
                    </button>
                  </>
                )}
              </div>
            </div>

            <AnimatePresence>
              {saved && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 px-4 py-3 rounded-xl"
                >
                  <CheckCircle2 size={15} className="text-green-500" /> Profile
                  saved successfully
                </motion.div>
              )}
            </AnimatePresence>

            {/* Editable fields — each has its own stable setter, NO Field component inside render */}
            <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">
              <Field
                label="Full Name"
                icon={User}
                editing={editing}
                value={editing ? name : user.name || ""}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
              <Field
                label="Email Address"
                icon={Mail}
                editing={editing}
                value={editing ? email : user.email || ""}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                type="email"
              />
              <Field
                label="Location"
                icon={MapPin}
                editing={editing}
                value={editing ? location : user.location || ""}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
              />
              <Field
                label="Website"
                icon={Globe}
                editing={editing}
                value={editing ? website : user.website || ""}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="yoursite.com"
              />
              {isArtist && (
                <div className="md:col-span-2">
                  <Field
                    label="Speciality"
                    icon={Palette}
                    editing={editing}
                    value={editing ? speciality : user.speciality || ""}
                    onChange={(e) => setSpeciality(e.target.value)}
                    placeholder="e.g. Painting & Sculpture"
                  />
                </div>
              )}
              <div className="md:col-span-2">
                <label className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 block mb-1.5">
                  Bio
                </label>
                {editing ? (
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell the world about yourself…"
                    className="w-full border border-ink/12 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-100 transition-all resize-none bg-white"
                  />
                ) : (
                  <p
                    className={`text-sm leading-relaxed ${user.bio ? "text-ink/80" : "text-ink/30 italic"}`}
                  >
                    {user.bio || "No bio yet — click Edit Profile to add one."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Wallet Card ───────────────────────────────────────────── */}
        <div className="relative bg-gradient-to-br from-cobalt-700 to-cobalt-500 rounded-3xl overflow-hidden mb-4 shadow-lg shadow-cobalt-600/20">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/4 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/4 -translate-x-1/4 pointer-events-none" />
          <div className="relative px-6 py-5 flex items-center justify-between">
            <div>
              <p className="text-white/50 text-[10px] font-semibold uppercase tracking-widest mb-1">
                Ambassador Wallet
              </p>
              <p className="text-white font-display text-4xl tracking-tight">
                {fmt(user.balance || 0)}
              </p>
              <p className="text-white/40 text-xs mt-1">Available balance</p>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <Wallet size={22} className="text-white" />
              </div>
              <button
                onClick={() => setDeposit(true)}
                className="flex items-center gap-1.5 bg-white text-cobalt-700 font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-cobalt-50 transition-all shadow-md"
              >
                <Plus size={14} /> Deposit Funds
              </button>
            </div>
          </div>
        </div>

        {/* ── Stats ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-2xl border border-black/6 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-cobalt-50 rounded-xl flex items-center justify-center">
                <Shield size={16} className="text-cobalt-600" />
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink/40">
                Account Type
              </p>
            </div>
            <p className="font-bold text-ink text-sm">
              {isArtist ? "🎨 Artist" : "🛍️ Collector"}
            </p>
            <p className="text-xs text-ink/40 mt-0.5">
              Member since {user.joined || "2026"}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-black/6 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                <TrendingUp size={16} className="text-blue-600" />
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink/40">
                Total Bids
              </p>
            </div>
            <p className="font-bold text-ink text-sm">8 active bids</p>
            <Link
              to="/bids"
              className="text-xs text-cobalt-600 hover:underline mt-0.5 block"
            >
              View all →
            </Link>
          </div>
        </div>

        {/* ── Sign out ──────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-black/6 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink/40 mb-0.5">
              Session
            </p>
            <p className="text-sm text-ink/60">
              Signed in as{" "}
              <span className="font-semibold text-ink">{user.email}</span>
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="text-sm text-red-500 hover:text-red-600 font-semibold border border-red-100 hover:border-red-200 px-4 py-2 rounded-full transition-all"
          >
            Sign out
          </button>
        </div>
      </div>

      <AnimatePresence>
        {depositOpen && <DepositModal onClose={() => setDeposit(false)} />}
      </AnimatePresence>
    </motion.div>
  );
}
