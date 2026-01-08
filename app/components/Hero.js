"use client";

import { motion } from "framer-motion";
import { useRouter } from "../contexts/RouterContext";

const Hero = () => {
  const { navigate } = useRouter();

  return (
    <section className="relative pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold"
            >
              New Collection 2026
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Premium Products for Modern Living
            </h1>

            <p className="text-xl text-slate-600">
              Discover our curated selection of high-quality products designed
              to elevate your everyday experience.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                onClick={() => navigate("products")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
              >
                Shop Now
              </motion.button>
              <motion.button
                onClick={() => navigate("offers")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold border-2 border-slate-200 hover:border-blue-600 transition-all"
              >
                View Offers
              </motion.button>
            </div>

            <div className="flex items-center gap-8 pt-6">
              <div>
                <p className="text-3xl font-bold text-slate-900">1000+</p>
                <p className="text-slate-600">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">50k+</p>
                <p className="text-slate-600">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">4.9</p>
                <p className="text-slate-600">Rating</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                alt="Hero Product"
                className="w-full rounded-3xl shadow-2xl"
              />
            </div>
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl opacity-20 blur-2xl"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-purple-400 to-pink-600 rounded-3xl opacity-20 blur-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
