"use client";

import { motion } from "framer-motion";
import { Truck, Shield, Package, TrendingUp } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Truck size={32} />,
      title: "Free Shipping",
      desc: "On orders over $50",
    },
    {
      icon: <Shield size={32} />,
      title: "Secure Payment",
      desc: "100% protected",
    },
    {
      icon: <Package size={32} />,
      title: "Easy Returns",
      desc: "30-day guarantee",
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Best Prices",
      desc: "Competitive rates",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center space-y-3"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="inline-block text-blue-600"
              >
                {feature.icon}
              </motion.div>
              <h3 className="font-bold text-lg text-slate-900">
                {feature.title}
              </h3>
              <p className="text-slate-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
