import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { RotateCcw } from 'lucide-react';

interface ReturnsPageProps {
  onNavigate: (page: string) => void;
}

export const ReturnsPage: React.FC<ReturnsPageProps> = ({ onNavigate }) => {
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
            <RotateCcw className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Returns & Exchanges</h1>
          <p className="text-xl text-gray-600">Our return policy explained</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <CardContent className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">30-Day Return Policy</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We offer a 30-day return policy from the date of delivery. If you're not satisfied 
                  with your purchase, you can return it for a full refund or exchange.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">How to Return</h2>
                <ol className="list-decimal list-inside text-gray-600 space-y-2">
                  <li>Contact our customer service team</li>
                  <li>Package the item in its original packaging</li>
                  <li>Include the return form with your order</li>
                  <li>Ship to our returns center</li>
                  <li>Receive your refund within 7-10 business days</li>
                </ol>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Conditions for Returns</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Item must be unused and in original condition</li>
                  <li>Original packaging must be intact</li>
                  <li>Receipt or proof of purchase required</li>
                  <li>Custom orders are non-returnable</li>
                </ul>
              </div>
              
              <div className="text-center pt-6">
                <Button
                  onClick={() => onNavigate('contact')}
                  className="bg-black hover:bg-gray-800"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};