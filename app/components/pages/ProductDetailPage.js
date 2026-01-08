"use client";

import { useRouter } from "../../contexts/RouterContext";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../../contexts/CartContext";
import { useState } from "react";

const ProductDetailPage = () => {
  const { selectedProduct, navigate } = useRouter();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  if (!selectedProduct) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Product Not Found
          </h1>
          <button
            onClick={() => navigate("products")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(selectedProduct);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("products")}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Products
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
              <img
                src={selectedProduct.images[selectedImage]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {selectedProduct.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-blue-500"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${selectedProduct.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wide">
                {selectedProduct.category}
              </span>
              <h1 className="text-4xl font-bold text-slate-900 mt-2">
                {selectedProduct.name}
              </h1>
              <div className="flex items-center gap-2 mt-4">
                <div className="flex items-center gap-1">
                  <Star size={20} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold">
                    {selectedProduct.rating}
                  </span>
                </div>
                <span className="text-slate-500">
                  ({selectedProduct.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-blue-600">
                ${selectedProduct.price}
              </span>
              {selectedProduct.originalPrice && (
                <span className="text-xl text-slate-400 line-through">
                  ${selectedProduct.originalPrice}
                </span>
              )}
              {selectedProduct.discount > 0 && (
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{selectedProduct.discount}%
                </span>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Description</h3>
              <p className="text-slate-600 leading-relaxed">
                {selectedProduct.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Features</h3>
              <ul className="space-y-2">
                {selectedProduct.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-slate-600"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 pt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 border-2 border-slate-200 rounded-xl hover:border-slate-300 transition-colors"
              >
                <Heart size={24} className="text-slate-600" />
              </motion.button>
            </div>

            <div className="text-sm text-slate-500">
              {selectedProduct.inStock ? (
                <span className="text-green-600 font-medium">✓ In Stock</span>
              ) : (
                <span className="text-red-600 font-medium">✗ Out of Stock</span>
              )}
            </div>
          </motion.div>
        </div>

        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full text-sm font-semibold z-50 flex items-center gap-2 shadow-lg"
          >
            <ShoppingCart size={16} />
            Added to cart!
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
