import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Zap, Star, ShoppingCart } from 'lucide-react';

interface HairPageProps {
  onNavigate: (page: string) => void;
}

export const HairPage: React.FC<HairPageProps> = ({ onNavigate }) => {
  const hairProducts = [
    { id: 1, name: 'Premium Black Hair', price: 2499, rating: 4.9, reviews: 234 },
    { id: 2, name: 'Golden Locks Deluxe', price: 5999, rating: 5.0, reviews: 189 },
    { id: 3, name: 'Silky Smooth Collection', price: 3499, rating: 4.8, reviews: 156 },
    { id: 4, name: 'Curly Wonder Set', price: 2999, rating: 4.7, reviews: 98 },
    { id: 5, name: 'Designer Hair Bundle', price: 4499, rating: 4.9, reviews: 145 },
    { id: 6, name: 'Vintage Hair Collection', price: 3999, rating: 4.6, reviews: 67 },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
            style={{ backgroundColor: '#D4AF37' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Zap className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Premium Hair Collection</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our exclusive range of premium hair products. 
            Quality you can trust, style you'll love.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {hairProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Zap className="w-16 h-16 text-gray-400" />
                  </motion.div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm ml-1">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                  </div>
                  <div className="text-2xl font-bold mb-4" style={{ color: '#D4AF37' }}>
                    ₹{product.price}
                  </div>
                  <Button
                    className="w-full bg-black hover:bg-gray-800"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};