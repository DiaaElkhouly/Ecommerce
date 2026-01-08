"use client";

import { motion } from "framer-motion";
import { Tag } from "lucide-react";
import { useRouter } from "../contexts/RouterContext";

const OffersBanner = () => {
  const { navigate } = useRouter();

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <Tag size={48} />
          </motion.div>
          <h2 className="text-5xl font-bold">Special Offers & Discounts</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Do not miss out on our exclusive deals! Save up to 28% on selected
            items.
          </p>
          <motion.button
            onClick={() => navigate("offers")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg"
          >
            Explore Offers
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default OffersBanner;
