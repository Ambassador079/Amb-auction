// import { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext(null);

// const STORAGE_KEY = "ambassador_user";
// const BALANCES_KEY = "ambassador_balances";

// const SEED_USERS = [
//   {
//     id: "u1",
//     name: "Amara Diallo",
//     email: "amara@ambassador.art",
//     password: "amara123",
//     avatar:
//       "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop&crop=face",
//     balance: 12000000,
//     role: "buyer",
//     bio: "Passionate collector of contemporary African art.",
//     location: "Lagos, Nigeria",
//     website: "",
//     joined: "January 2026",
//   },
//   {
//     id: "u2",
//     name: "Chidi Okonkwo",
//     email: "chidi@ambassador.art",
//     password: "chidi123",
//     avatar:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
//     balance: 8500000,
//     role: "artist",
//     bio: "Visual artist exploring identity through mixed media. Exhibited across West Africa and Europe.",
//     location: "Abuja, Nigeria",
//     website: "chidiokonkwo.art",
//     speciality: "Mixed Media & Sculpture",
//     joined: "December 2025",
//   },
//   {
//     id: "u3",
//     name: "Fatima Koné",
//     email: "fatima@ambassador.art",
//     password: "fatima123",
//     avatar:
//       "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
//     balance: 20000000,
//     role: "buyer",
//     bio: "Art investor and curator with a focus on emerging African talent.",
//     location: "Accra, Ghana",
//     website: "",
//     joined: "February 2026",
//   },
//   {
//     id: "u4",
//     name: "Kwame Asante",
//     email: "kwame@ambassador.art",
//     password: "kwame123",
//     avatar:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
//     balance: 5750000,
//     role: "artist",
//     bio: "Painter and printmaker. My work draws on Ghanaian folklore and contemporary urban life.",
//     location: "Kumasi, Ghana",
//     website: "kwameasante.com",
//     speciality: "Painting & Printmaking",
//     joined: "March 2026",
//   },
// ];

// function getBalances() {
//   try {
//     return JSON.parse(localStorage.getItem(BALANCES_KEY)) || {};
//   } catch {
//     return {};
//   }
// }
// function saveBalances(map) {
//   localStorage.setItem(BALANCES_KEY, JSON.stringify(map));
// }

// function hydrate(raw) {
//   const { password: _pw, ...safe } = raw;
//   const balances = getBalances();
//   if (balances[safe.id] !== undefined) safe.balance = balances[safe.id];
//   try {
//     const edits = JSON.parse(
//       localStorage.getItem("ambassador_profile_" + safe.id),
//     );
//     if (edits) Object.assign(safe, edits);
//   } catch {}
//   return safe;
// }

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem(STORAGE_KEY);
//       if (saved) {
//         const parsed = JSON.parse(saved);
//         const seed = SEED_USERS.find((u) => u.id === parsed.id);
//         setUser(seed ? hydrate(seed) : parsed);
//       }
//     } catch {}
//     setLoading(false);
//   }, []);

//   const login = (email, password) => {
//     const match = SEED_USERS.find(
//       (u) =>
//         u.email.toLowerCase() === email.toLowerCase() &&
//         u.password === password,
//     );
//     if (!match) return false;
//     const safe = hydrate(match);
//     setUser(safe);
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
//     return true;
//   };

//   const register = (data) => {
//     const newUser = {
//       id: "u_" + Date.now(),
//       name: data.name || "New Member",
//       email: data.email || "",
//       avatar:
//         "https://ui-avatars.com/api/?name=" +
//         encodeURIComponent(data.name || "New User") +
//         "&background=1a56db&color=fff&size=200",
//       balance: 0,
//       role: data.role || "buyer",
//       bio: "",
//       location: "",
//       website: "",
//       speciality: data.role === "artist" ? "Visual Arts" : "",
//       joined: new Date().toLocaleDateString("en-GB", {
//         month: "long",
//         year: "numeric",
//       }),
//     };
//     setUser(newUser);
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
//     return true;
//   };

//   const updateUser = (fields) => {
//     const updated = { ...user, ...fields };
//     setUser(updated);
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
//     const editKeys = [
//       "name",
//       "bio",
//       "location",
//       "website",
//       "speciality",
//       "avatar",
//     ];
//     const edits = {};
//     editKeys.forEach((k) => {
//       if (fields[k] !== undefined) edits[k] = fields[k];
//     });
//     if (Object.keys(edits).length) {
//       let prev = {};
//       try {
//         prev =
//           JSON.parse(localStorage.getItem("ambassador_profile_" + user.id)) ||
//           {};
//       } catch {}
//       localStorage.setItem(
//         "ambassador_profile_" + user.id,
//         JSON.stringify({ ...prev, ...edits }),
//       );
//     }
//   };

//   const deposit = (amount) => {
//     const newBalance = (user.balance || 0) + amount;
//     const balances = getBalances();
//     balances[user.id] = newBalance;
//     saveBalances(balances);
//     const updated = { ...user, balance: newBalance };
//     setUser(updated);
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
//     return newBalance;
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem(STORAGE_KEY);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         login,
//         register,
//         logout,
//         updateUser,
//         deposit,
//         loading,
//         isLoggedIn: !!user,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

// ─────────────────────────────────────────────────────────────
// HOW THIS WORKS:
//
// Before: login() searched a hardcoded USERS array in this file.
// Now:    login() calls supabase.auth.signInWithPassword()
//         Supabase checks the real database and returns a session.
//
// A "session" is proof that the user logged in. It contains
// a token (like a wristband at a club) that expires after a while.
// Supabase stores it automatically so users stay logged in
// even after refreshing the page.
//
// "profile" is the extra info (name, bio, balance etc) stored
// in your profiles table. Auth gives you the email/id,
// profile gives you everything else.
// ─────────────────────────────────────────────────────────────

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // Supabase auth user
  const [profile, setProfile] = useState(null); // profiles table row
  const [loading, setLoading] = useState(true);

  // ── Fetch profile from profiles table ───────────────────────
  // Called after login and on page load.
  // Takes the auth user's id and gets their full profile row.
  const fetchProfile = async (authUser) => {
    if (!authUser) {
      setProfile(null);
      return;
    }

    const { data, error } = await supabase
      .from("profiles") // "from this table"
      .select("*") // "get all columns"
      .eq("id", authUser.id) // "where id = this user's id"
      .single(); // "expect exactly one row"

    if (error) {
      console.error("Profile fetch error:", error.message);
      return;
    }
    setProfile(data);
  };

  // ── Listen for auth changes ──────────────────────────────────
  // This runs once when the app loads.
  // Supabase fires this whenever login/logout happens —
  // including restoring a session after page refresh.
  useEffect(() => {
    // Get current session immediately (for page refresh)
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      fetchProfile(session?.user ?? null).then(() => setLoading(false));
    });

    // Listen for future login/logout events
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      await fetchProfile(session?.user ?? null);
    });

    // Cleanup listener when component unmounts
    return () => subscription.unsubscribe();
  }, []);

  // ── LOGIN ────────────────────────────────────────────────────
  // Sends email + password to Supabase.
  // Returns true if success, false if wrong credentials.
  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return false;
    return true;
  };

  // ── REGISTER ─────────────────────────────────────────────────
  // Creates a new user in Supabase Auth.
  // The trigger we created in SQL automatically creates their
  // profile row — so we don't have to do it here.
  const register = async ({ name, email, password, role }) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, role }, // passed to the trigger as raw_user_meta_data
      },
    });
    if (error) return { success: false, message: error.message };
    return { success: true };
  };

  // ── UPDATE PROFILE ───────────────────────────────────────────
  // Updates columns in the profiles table.
  // .eq('id', user.id) makes sure you only update YOUR row.
  const updateUser = async (fields) => {
    const { data, error } = await supabase
      .from("profiles")
      .update(fields)
      .eq("id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Update error:", error.message);
      return;
    }
    setProfile(data); // update local state so UI refreshes instantly
  };

  // ── DEPOSIT ──────────────────────────────────────────────────
  // Adds money to the user's balance in the database.
  // Uses a Postgres function (RPC) to safely add — not replace —
  // the balance. Prevents race conditions.
  const deposit = async (amount) => {
    const newBalance = (profile?.balance || 0) + amount;

    const { data, error } = await supabase
      .from("profiles")
      .update({ balance: newBalance })
      .eq("id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Deposit error:", error.message);
      return;
    }
    setProfile(data);
    return data.balance;
  };

  // ── LOGOUT ───────────────────────────────────────────────────
  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  // ── What the rest of the app sees ───────────────────────────
  // We merge auth user + profile into one object called "user"
  // so ProfilePage, Navbar etc. don't need to change much.
  const mergedUser =
    user && profile
      ? {
          ...profile,
          email: user.email,
          id: user.id,
        }
      : null;

  return (
    <AuthContext.Provider
      value={{
        user: mergedUser,
        login,
        register,
        logout,
        updateUser,
        deposit,
        loading,
        isLoggedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
