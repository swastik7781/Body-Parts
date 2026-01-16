import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { FileText } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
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
            <FileText className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600">Please read our terms carefully</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <CardContent className="space-y-6">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  By accessing and using Sribatsa - powered by Swastik, you accept and agree to be bound 
                  by the terms and provision of this agreement.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">2. Use License</h2>
                <p className="text-gray-600 leading-relaxed">
                  Permission is granted to temporarily download one copy of the materials on Sribatsa 
                  for personal, non-commercial transitory viewing only.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">3. Disclaimer</h2>
                <p className="text-gray-600 leading-relaxed">
                  The materials on Sribatsa are provided on an 'as is' basis. Sribatsa makes no warranties, 
                  expressed or implied, and hereby disclaims and negates all other warranties.
                </p>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">4. Limitations</h2>
                <p className="text-gray-600 leading-relaxed">
                  In no event shall Sribatsa or its suppliers be liable for any damages (including, without 
                  limitation, damages for loss of data or profit, or due to business interruption).
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};