import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Truck } from 'lucide-react';

interface ShippingPageProps {
  onNavigate: (page: string) => void;
}

export const ShippingPage: React.FC<ShippingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ backgroundColor: '#D4AF37' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <Truck className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Shipping Information</h1>
          <p className="text-xl text-gray-600">Delivery options and timelines</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <CardContent className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Shipping Options</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-black pl-4">
                    <h3 className="font-semibold">Standard Shipping</h3>
                    <p className="text-gray-600">5-7 business days - ₹99</p>
                  </div>
                  <div className="border-l-4 border-black pl-4">
                    <h3 className="font-semibold">Express Shipping</h3>
                    <p className="text-gray-600">2-3 business days - ₹299</p>
                  </div>
                  <div className="border-l-4 border-black pl-4">
                    <h3 className="font-semibold">Premium Shipping</h3>
                    <p className="text-gray-600">Next day delivery - ₹499</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">International Shipping</h2>
                <p className="text-gray-600 leading-relaxed">
                  We ship to over 50 countries worldwide. International shipping rates and 
                  delivery times vary by destination. Please contact us for specific information.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Order Processing</h2>
                <p className="text-gray-600 leading-relaxed">
                  Orders are processed within 24-48 hours. You will receive a confirmation 
                  email with tracking information once your order ships.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};