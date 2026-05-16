// src/pages/SeedPage.jsx
// ─────────────────────────────────────────────────────────────
// Visit /seed in your browser ONCE to create the 4 demo users.
// After it says "Done", delete this page or just ignore it.
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import { supabase } from "../lib/supabase";

const DEMO_USERS = [
  {
    email: "amara@ambassador.art",
    password: "amara123",
    profile: {
      name: "Amara Diallo",
      role: "buyer",
      bio: "Passionate collector of contemporary African art.",
      location: "Lagos, Nigeria",
      balance: 12000000,
      avatar_url:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face",
      joined: "January 2026",
    },
  },
  {
    email: "chidi@ambassador.art",
    password: "chidi123",
    profile: {
      name: "Chidi Okonkwo",
      role: "artist",
      bio: "Visual artist exploring identity through mixed media.",
      location: "Abuja, Nigeria",
      speciality: "Mixed Media & Sculpture",
      balance: 8500000,
      avatar_url:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      joined: "December 2025",
    },
  },
  {
    email: "fatima@ambassador.art",
    password: "fatima123",
    profile: {
      name: "Fatima Koné",
      role: "buyer",
      bio: "Art investor and curator focusing on emerging African talent.",
      location: "Accra, Ghana",
      balance: 20000000,
      avatar_url:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
      joined: "February 2026",
    },
  },
  {
    email: "kwame@ambassador.art",
    password: "kwame123",
    profile: {
      name: "Kwame Asante",
      role: "artist",
      bio: "Painter and printmaker drawing on Ghanaian folklore.",
      location: "Kumasi, Ghana",
      speciality: "Painting & Printmaking",
      balance: 5750000,
      avatar_url:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
      joined: "March 2026",
    },
  },
];

export default function SeedPage() {
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const push = (msg, ok = true) =>
    setLog((l) => [...l, { msg, ok, t: new Date().toLocaleTimeString() }]);

  const seed = async () => {
    setRunning(true);
    setLog([]);

    for (const u of DEMO_USERS) {
      push(`Creating ${u.email}…`, true);

      // 1. Try signing up
      const { data, error: signUpErr } = await supabase.auth.signUp({
        email: u.email,
        password: u.password,
        options: { data: { name: u.profile.name, role: u.profile.role } },
      });

      if (signUpErr) {
        // Already exists — try signing in to get their ID
        if (signUpErr.message.includes("already")) {
          push(`  → Already exists, fetching profile…`, true);
          const { data: signInData } = await supabase.auth.signInWithPassword({
            email: u.email,
            password: u.password,
          });
          if (signInData?.user) {
            await supabase
              .from("profiles")
              .upsert({ id: signInData.user.id, email: u.email, ...u.profile });
            push(`  ✓ Profile updated for ${u.profile.name}`, true);
          }
        } else {
          push(`  ✗ Error: ${signUpErr.message}`, false);
        }
        continue;
      }

      if (data?.user) {
        // 2. Upsert profile row
        const { error: profileErr } = await supabase
          .from("profiles")
          .upsert({ id: data.user.id, email: u.email, ...u.profile });

        if (profileErr) {
          push(`  ✗ Profile error: ${profileErr.message}`, false);
        } else {
          push(`  ✓ Created ${u.profile.name} (${u.profile.role})`, true);
        }
      }

      // Small delay between users
      await new Promise((r) => setTimeout(r, 600));
    }

    // Sign out so we're not left logged in as the last user
    await supabase.auth.signOut();
    push("─────────────────────────────────");
    push("✓ Seeding complete! You can now log in with any demo account.");
    setDone(true);
    setRunning(false);
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">
        <div className="mb-6">
          <div className="w-12 h-12 bg-cobalt-600 rounded-2xl flex items-center justify-center mb-4">
            <span className="font-display text-white text-lg">Aм</span>
          </div>
          <h1 className="font-display text-2xl text-ink mb-1">
            Demo User Seeder
          </h1>
          <p className="text-sm text-ink/50">
            This creates the 4 demo accounts in your Supabase database.
            <br />
            Run it once — then visit{" "}
            <a href="/login" className="text-cobalt-600 underline">
              /login
            </a>{" "}
            and use the tiny dot to fill credentials.
          </p>
        </div>

        {!done && (
          <button
            onClick={seed}
            disabled={running}
            className="w-full bg-cobalt-600 hover:bg-cobalt-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl text-sm transition-all mb-6 flex items-center justify-center gap-2"
          >
            {running ? (
              <>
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
                Creating users…
              </>
            ) : (
              "🌱 Seed Demo Users"
            )}
          </button>
        )}

        {done && (
          <div className="mb-6 flex gap-3">
            <a
              href="/login"
              className="flex-1 bg-cobalt-600 hover:bg-cobalt-700 text-white font-bold py-3.5 rounded-xl text-sm text-center transition-all"
            >
              Go to Login →
            </a>
            <a
              href="/"
              className="flex-1 border border-ink/10 hover:bg-gray-50 text-ink font-semibold py-3.5 rounded-xl text-sm text-center transition-all"
            >
              Home
            </a>
          </div>
        )}

        {/* Log output */}
        {log.length > 0 && (
          <div className="bg-gray-50 border border-ink/8 rounded-2xl p-4 font-mono text-xs space-y-1 max-h-64 overflow-y-auto">
            {log.map((l, i) => (
              <div key={i} className={l.ok ? "text-ink/70" : "text-red-500"}>
                <span className="text-ink/30 mr-2">{l.t}</span>
                {l.msg}
              </div>
            ))}
          </div>
        )}

        <p className="text-[10px] text-ink/30 mt-4 text-center">
          After seeding, you can remove /seed from App.jsx if you want
        </p>
      </div>
    </div>
  );
}
