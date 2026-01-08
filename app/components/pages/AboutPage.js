"use client";

import { motion } from "framer-motion";
import { Heart, Shield, Truck, Users } from "lucide-react";

const AboutPage = () => {
  const features = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "Every product undergoes rigorous testing to ensure the highest quality standards.",
    },
    {
      icon: Truck,
      title: "Fast Shipping",
      description:
        "Quick and reliable delivery to get your orders to you as soon as possible.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We're here to help with any questions or concerns.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description:
        "Our experienced team is passionate about technology and customer service.",
    },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            About StoreX
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Your trusted destination for premium electronics and gadgets.
            We&apos;re committed to providing exceptional products and
            outstanding customer service.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-blue-100 leading-relaxed">
                Founded with a passion for technology and innovation, StoreX has
                been serving customers worldwide for over a decade. We believe
                that great products should be accessible to everyone, which is
                why we carefully curate our selection to include only the best
                electronics and gadgets from trusted manufacturers.
              </p>
              <p className="text-lg text-blue-100 leading-relaxed mt-4">
                Our mission is simple: to provide an exceptional shopping
                experience that combines quality products, competitive prices,
                and outstanding customer service. Every purchase you make helps
                support our commitment to innovation and customer satisfaction.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Why Choose StoreX?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Have questions about our products or need assistance with your
              order? Our customer service team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                Contact Support
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
              >
                Live Chat
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
