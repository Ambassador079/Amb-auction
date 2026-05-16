import { motion } from "framer-motion";
import {
  ShoppingBag,
  Gavel,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { artworks } from "../data/artworks";
import {
  pageTransition,
  staggerContainer,
  staggerItem,
} from "../animations/variants";

// Seed some fake bid history using real artworks
function getFakeBids(userId) {
  const pool = artworks.slice(0, 8);
  const statuses = [
    "winning",
    "outbid",
    "won",
    "won",
    "outbid",
    "winning",
    "won",
    "outbid",
  ];
  return pool.map((aw, i) => ({
    id: `bid-${userId}-${i}`,
    artwork: aw,
    amount: aw.currentBid ? aw.currentBid * (0.85 + i * 0.04) : aw.price * 0.9,
    status: statuses[i % statuses.length],
    date: new Date(Date.now() - i * 86400000 * 2).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  }));
}

const STATUS_CONFIG = {
  winning: {
    label: "Winning",
    color: "bg-green-50 text-green-600 border-green-100",
    icon: TrendingUp,
  },
  outbid: {
    label: "Outbid",
    color: "bg-red-50 text-red-500 border-red-100",
    icon: XCircle,
  },
  won: {
    label: "Won",
    color: "bg-cobalt-50 text-cobalt-600 border-cobalt-100",
    icon: CheckCircle2,
  },
};

function formatPrice(n) {
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(2)}M`;
  return `₦${Math.round(n).toLocaleString()}`;
}

export default function BidsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  const bids = getFakeBids(user.id);
  const winning = bids.filter((b) => b.status === "winning").length;
  const won = bids.filter((b) => b.status === "won").length;
  const outbid = bids.filter((b) => b.status === "outbid").length;

  return (
    <motion.div
      {...pageTransition}
      className="min-h-screen bg-ivory pt-24 pb-16"
    >
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mb-8"
        >
          <motion.p
            variants={staggerItem}
            className="text-xs font-semibold uppercase tracking-widest text-cobalt-600 mb-1"
          >
            My Account
          </motion.p>
          <motion.h1
            variants={staggerItem}
            className="font-display text-3xl text-ink"
          >
            My Bids
          </motion.h1>
          <motion.p variants={staggerItem} className="text-sm text-ink/50 mt-1">
            Track all your auction activity
          </motion.p>
        </motion.div>

        {/* Summary cards */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            {
              label: "Currently Winning",
              value: winning,
              icon: TrendingUp,
              color: "bg-green-50 text-green-600",
            },
            {
              label: "Auctions Won",
              value: won,
              icon: CheckCircle2,
              color: "bg-cobalt-50 text-cobalt-600",
            },
            {
              label: "Outbid",
              value: outbid,
              icon: XCircle,
              color: "bg-red-50 text-red-500",
            },
          ].map(({ label, value, icon: Icon, color }) => (
            <motion.div
              key={label}
              variants={staggerItem}
              className="bg-white rounded-2xl border border-ink/8 p-5 shadow-sm text-center"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 ${color}`}
              >
                <Icon size={18} />
              </div>
              <p className="font-display text-2xl text-ink font-bold">
                {value}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 mt-1">
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bids list */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="space-y-3"
        >
          <motion.p
            variants={staggerItem}
            className="text-xs font-semibold uppercase tracking-widest text-ink/40 mb-4"
          >
            Bid History
          </motion.p>
          {bids.map((bid, i) => {
            const cfg = STATUS_CONFIG[bid.status];
            const StatusIcon = cfg.icon;
            return (
              <motion.div
                key={bid.id}
                variants={staggerItem}
                className="bg-white rounded-2xl border border-ink/8 shadow-sm overflow-hidden flex items-center gap-4 p-4 hover:shadow-md transition-shadow"
              >
                {/* Artwork thumbnail */}
                <Link to={`/artwork/${bid.artwork.id}`} className="shrink-0">
                  <img
                    src={bid.artwork.image}
                    alt={bid.artwork.title}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link to={`/artwork/${bid.artwork.id}`}>
                    <p className="font-semibold text-sm text-ink truncate hover:text-cobalt-600 transition-colors">
                      {bid.artwork.title}
                    </p>
                  </Link>
                  <p className="text-xs text-ink/40 mt-0.5">
                    {bid.artwork.artist.name} · {bid.date}
                  </p>
                </div>

                {/* Bid amount */}
                <div className="text-right shrink-0">
                  <p className="font-mono font-bold text-sm text-ink">
                    {formatPrice(bid.amount)}
                  </p>
                  <p className="text-[10px] text-ink/40 mt-0.5">Your bid</p>
                </div>

                {/* Status badge */}
                <div
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border shrink-0 ${cfg.color}`}
                >
                  <StatusIcon size={11} />
                  {cfg.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Empty state fallback (won't show but good to have) */}
        {bids.length === 0 && (
          <div className="text-center py-24">
            <Gavel size={40} className="mx-auto text-ink/20 mb-4" />
            <p className="font-display text-xl text-ink/40">No bids yet</p>
            <p className="text-sm text-ink/30 mt-1 mb-6">
              Start bidding on auctions to see them here
            </p>
            <Link to="/auctions" className="btn-primary">
              Browse Auctions
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
}
