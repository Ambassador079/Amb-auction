// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";
// import { useEffect } from "react";
// import { AuthProvider } from "./context/AuthContext";
// import Navbar from "./components/layout/Navbar";
// import Footer from "./components/layout/Footer";
// import HomePage from "./pages/HomePage";
// import AuctionsPage from "./pages/AuctionsPage";
// import ProductDetailPage from "./pages/ProductDetailPage";
// import ArtistPage from "./pages/ArtistPage";
// import CheckoutPage from "./pages/CheckoutPage";
// import { LoginPage, RegisterPage } from "./pages/AuthPages";
// import ProfilePage from "./pages/ProfilePage";
// import BidsPage from "./pages/BidsPage";
// import PitchPage from "./pages/PitchPage";

// function ScrollToTop() {
//   const { pathname } = useLocation();
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);
//   return null;
// }

// function AnimatedRoutes() {
//   const location = useLocation();
//   const noChrome = ["/login", "/register"].includes(location.pathname);

//   return (
//     <>
//       <ScrollToTop />
//       {!noChrome && <Navbar />}
//       <AnimatePresence mode="wait">
//         <Routes location={location} key={location.pathname}>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/auctions" element={<AuctionsPage />} />
//           <Route path="/collections" element={<AuctionsPage />} />
//           <Route path="/collections/:id" element={<AuctionsPage />} />
//           <Route path="/artists" element={<AuctionsPage />} />
//           <Route path="/artwork/:id" element={<ProductDetailPage />} />
//           <Route path="/artist/:id" element={<ArtistPage />} />
//           <Route path="/checkout" element={<CheckoutPage />} />
//           <Route path="/profile" element={<ProfilePage />} />
//           <Route path="/bids" element={<BidsPage />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/register" element={<RegisterPage />} />
//           <Route path="/pitch" element={<PitchPage />} />
//         </Routes>
//       </AnimatePresence>
//       {!noChrome && <Footer />}
//     </>
//   );
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <AnimatedRoutes />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import AuctionsPage from "./pages/AuctionsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ArtistPage from "./pages/ArtistPage";
import CheckoutPage from "./pages/CheckoutPage";
import { LoginPage, RegisterPage } from "./pages/AuthPages";
import ProfilePage from "./pages/ProfilePage";
import BidsPage from "./pages/BidsPage";
import PitchPage from "./pages/PitchPage";
import SeedPage from "./pages/SeedPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const noChrome = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      <ScrollToTop />
      {!noChrome && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/auctions" element={<AuctionsPage />} />
          <Route path="/collections" element={<AuctionsPage />} />
          <Route path="/collections/:id" element={<AuctionsPage />} />
          <Route path="/artists" element={<AuctionsPage />} />
          <Route path="/artwork/:id" element={<ProductDetailPage />} />
          <Route path="/artist/:id" element={<ArtistPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/bids" element={<BidsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/pitch" element={<PitchPage />} />
          <Route path="/seed" element={<SeedPage />} />
        </Routes>
      </AnimatePresence>
      {!noChrome && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
