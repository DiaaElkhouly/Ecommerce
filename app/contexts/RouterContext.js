"use client";

import { createContext, useContext, useState } from "react";
import { products } from "../data/products";

const RouterContext = createContext();

export const RouterProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const navigate = (page, productSlug = null) => {
    setCurrentPage(page);
    if (productSlug) {
      const product = products.find((p) => p.slug === productSlug);
      setSelectedProduct(product);
    } else {
      setSelectedProduct(null);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <RouterContext.Provider value={{ currentPage, selectedProduct, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);
