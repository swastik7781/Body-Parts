import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Zap, Hand, Eye, Heart, User } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    icon: string;
  };
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const getIcon = () => {
    switch (product.icon) {
      case 'Zap': return <Zap className="w-16 h-16 text-gray-400" />;
      case 'Hand': return <Hand className="w-16 h-16 text-gray-400" />;
      case 'Eye': return <Eye className="w-16 h-16 text-gray-400" />;
      case 'Heart': return <Heart className="w-16 h-16 text-gray-400" />;
      case 'User': return <User className="w-16 h-16 text-gray-400" />;
      default: return <Zap className="w-16 h-16 text-gray-400" />;
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
      <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {getIcon()}
        </motion.div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-serif font-bold mb-2">{product.name}</h3>
        <div className="text-2xl font-bold mb-4" style={{ color: '#D4AF37' }}>
          ₹{product.price}
        </div>
        <Button
          onClick={() => addToCart(product)}
          className="w-full bg-black hover:bg-gray-800"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};