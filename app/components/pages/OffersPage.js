"use client";

import { motion } from "framer-motion";
import { Tag } from "lucide-react";
import { products } from "../../data/products";
import ProductCard from "../ProductCard";

const OffersPage = () => {
  const discountedProducts = products.filter((product) => product.discount > 0);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold mb-4">
            <Tag size={16} />
            Special Offers
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Limited Time Deals
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Don't miss out on our exclusive discounts! Save big on premium products
            with up to 28% off.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {discountedProducts.map((product, index) => (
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

        {discountedProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Tag size={48} className="text-slate-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-slate-600 mb-2">
              No Offers Available
            </h3>
            <p className="text-slate-500">
              Check back later for new deals and discounts!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default OffersPage;
