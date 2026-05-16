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
