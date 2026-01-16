import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from './ProductCard';

export const ProductGrid: React.FC = () => {
  const products = [
    { id: 1, name: 'Premium Hair', price: 2499, icon: 'Zap' },
    { id: 2, name: 'Luxury Hand', price: 4999, icon: 'Hand' },
    { id: 3, name: 'Designer Nails', price: 1499, icon: 'Eye' },
    { id: 4, name: 'Perfect Eyebrow', price: 999, icon: 'Heart' },
    { id: 5, name: 'Exotic Tongue', price: 3999, icon: 'User' },
    { id: 6, name: 'Golden Locks', price: 5999, icon: 'Zap' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -10 }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
};