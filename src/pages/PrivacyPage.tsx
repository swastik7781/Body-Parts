import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Shield } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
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
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">Your privacy is important to us</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <CardContent className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Information We Collect</h2>
                <p className="text-gray-600 leading-relaxed">
                  We collect information from you when you register on our site, place an order, 
                  subscribe to our newsletter, or fill out a form.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">How We Use Your Information</h2>
                <p className="text-gray-600 leading-relaxed">
                  Any of the information we collect from you may be used to personalize your experience, 
                  improve our website, and process transactions.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Data Protection</h2>
                <p className="text-gray-600 leading-relaxed">
                  We implement a variety of security measures to maintain the safety of your personal 
                  information when you enter, submit, or access your personal information.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Cookies</h2>
                <p className="text-gray-600 leading-relaxed">
                  We use cookies to understand and save your preferences for future visits and compile 
                  aggregate data about site traffic and site interaction.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};