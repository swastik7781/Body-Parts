import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Heart, Award, Users, Target } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const values = [
    { icon: <Heart className="w-8 h-8" />, title: "Passion", description: "Dedicated to providing the finest body parts" },
    { icon: <Award className="w-8 h-8" />, title: "Quality", description: "Every product meets our high standards" },
    { icon: <Users className="w-8 h-8" />, title: "Community", description: "Building trust with every customer" },
    { icon: <Target className="w-8 h-8" />, title: "Innovation", description: "Always pushing boundaries" },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About Sribatsa</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Founded with a vision to revolutionize the body parts industry, 
            Sribatsa - powered by Swastik - has become the trusted name in quality and innovation.
          </p>
        </motion.div>

        <motion.div
          className="mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <CardContent>
              <h2 className="text-2xl font-serif font-bold mb-4">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                What started as a dream in 2020 has grown into a movement. We recognized a need for 
                premium quality body parts that customers could trust. Today, we're proud to serve 
                thousands of satisfied customers worldwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to excellence drives everything we do. From carefully sourcing our products 
                to ensuring every customer receives the best service, we're dedicated to making your 
                experience exceptional.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -5 }}
            >
              <Card className="p-6 h-full">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="flex-shrink-0"
                    style={{ color: '#D4AF37' }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {value.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-serif font-bold mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};