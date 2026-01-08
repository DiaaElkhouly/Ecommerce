"use client";

import { motion } from "framer-motion";
import { useRouter } from "../contexts/RouterContext";
import { categories } from "../data/products";

const Categories = () => {
  const { navigate } = useRouter();

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-slate-600 text-lg">
            Explore our diverse range of products
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => navigate("products")}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {category.name}
              </h3>
              <p className="text-slate-600">{category.count} Products</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
