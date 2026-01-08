"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Star, Check } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { useRouter } from "../contexts/RouterContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { navigate } = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => navigate("product", product.slug)}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group relative"
    >
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold z-10 flex items-center gap-2 shadow-lg"
          >
            <Check size={16} />
            Added to cart!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative overflow-hidden aspect-square">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
        />
        {product.discount > 0 && (
          <motion.div
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold"
          >
            -{product.discount}%
          </motion.div>
        )}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-red-50 transition-colors"
        >
          <Heart size={20} className="text-slate-700" />
        </motion.button>
      </div>

      <div className="p-5">
        <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="font-bold text-lg mt-2 text-slate-900 line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mt-2">
          <Star size={16} className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-semibold">{product.rating}</span>
          <span className="text-sm text-slate-500">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-2xl font-bold text-blue-600">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <motion.button
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-md"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
