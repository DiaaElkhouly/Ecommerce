"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { products } from "../../data/products";
import ProductCard from "../ProductCard";
import { useRouter } from "../../contexts/RouterContext";

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const { navigate } = useRouter();

  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "All" && product.category !== selectedCategory)
      return false;
    if (priceRange === "Under $100" && product.price >= 100) return false;
    if (
      priceRange === "$100-$300" &&
      (product.price < 100 || product.price > 300)
    )
      return false;
    if (priceRange === "Over $300" && product.price <= 300) return false;
    return true;
  });

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            All Products
          </h1>
          <p className="text-slate-600 text-lg">
            Discover our complete collection
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-64 space-y-6"
          >
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Filter size={20} />
                Filters
              </h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Category</h4>
                  <div className="space-y-2">
                    {["All", "Audio", "Wearables", "Accessories"].map((cat) => (
                      <label
                        key={cat}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === cat}
                          onChange={() => setSelectedCategory(cat)}
                          className="text-blue-600"
                        />
                        <span className="text-slate-700">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Price Range</h4>
                  <div className="space-y-2">
                    {["All", "Under $100", "$100-$300", "Over $300"].map(
                      (range) => (
                        <label
                          key={range}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="price"
                            checked={priceRange === range}
                            onChange={() => setPriceRange(range)}
                            className="text-blue-600"
                          />
                          <span className="text-slate-700">{range}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-slate-600">
                Showing {filteredProducts.length} product
                {filteredProducts.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
