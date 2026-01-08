"use client";

import { CartProvider } from "./contexts/CartContext";
import { RouterProvider } from "./contexts/RouterContext";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import HomePage from "./components/pages/HomePage";
import ProductsPage from "./components/pages/ProductsPage";
import ProductDetailPage from "./components/pages/ProductDetailPage";
import OffersPage from "./components/pages/OffersPage";
import AboutPage from "./components/pages/AboutPage";
import Footer from "./components/Footer";
import { useRouter } from "./contexts/RouterContext";

const App = () => {
  const { currentPage } = useRouter();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CartSidebar />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentPage === "home" && <HomePage />}
          {currentPage === "products" && <ProductsPage />}
          {currentPage === "product" && <ProductDetailPage />}
          {currentPage === "offers" && <OffersPage />}
          {currentPage === "about" && <AboutPage />}
        </motion.div>
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default function Home() {
  return (
    <CartProvider>
      <RouterProvider>
        <App />
      </RouterProvider>
    </CartProvider>
  );
}
