import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Zap, Hand, Eye, Heart, Star, ShoppingCart, Filter, Droplets, Sparkles, Crown, Flame, Zap as Lightning, Wind, Sun, Moon, Radio, Waves, Brain, Rocket, Infinity, Users, Package, TrendingUp, ArrowRight } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('home');

  // Arnab's body parts with maximum chaos
  const arnabBodyParts = [
    { id: 1, name: "Arnab's Radio Head", price: 99999, icon: Radio, color: '#FF1493' },
    { id: 2, name: "Arnab's Sonic Brain", price: 149999, icon: Brain, color: '#00CED1' },
    { id: 3, name: "Arnab's Lightning Eyes", price: 79999, icon: Eye, color: '#FFD700' },
    { id: 4, name: "Arnab's Fire Mouth", price: 59999, icon: Flame, color: '#FF4500' },
    { id: 5, name: "Arnab's Rainbow Hair", price: 89999, icon: Zap, color: '#32CD32' },
    { id: 6, name: "Arnab's Quantum Hands", price: 119999, icon: Hand, color: '#9370DB' },
    { id: 7, name: "Arnab's Infinity Fingers", price: 49999, icon: Infinity, color: '#FF69B4' },
    { id: 8, name: "Arnab's Cosmic Nails", price: 29999, icon: Star, color: '#00BFFF' },
    { id: 9, name: "Arnab's Thunder Heart", price: 199999, icon: Heart, color: '#DC143C' },
    { id: 10, name: "Arnab's Solar Lungs", price: 159999, icon: Sun, color: '#FFA500' },
    { id: 11, name: "Arnab's Lunar Liver", price: 139999, icon: Moon, color: '#4B0082' },
    { id: 12, name: "Arnab's Wave Tongue", price: 69999, icon: Waves, color: '#00FA9A' },
    { id: 13, name: "Arnab's Rocket Feet", price: 179999, icon: Rocket, color: '#FF1493' },
    { id: 14, name: "Arnab's Neon Toes", price: 39999, icon: Star, color: '#7FFF00' },
    { id: 15, name: "Arnab's Plasma Blood", price: 299999, icon: Zap, color: '#FF0000' },
    { id: 16, name: "Arnab's Galaxy Skin", price: 399999, icon: Star, color: '#9400D3' },
    { id: 17, name: "Arnab's Diamond Bones", price: 499999, icon: Sparkles, color: '#B0E0E6' },
    { id: 18, name: "Arnab's Golden Soul", price: 999999, icon: Crown, color: '#FFD700' },
  ];

  // All colors of the world for maximum chaos
  const worldColors = [
    '#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3',
    '#FF1493', '#00CED1', '#FFD700', '#FF4500', '#32CD32', '#9370DB', '#FF69B4',
    '#00BFFF', '#DC143C', '#FFA500', '#4B0082', '#00FA9A', '#7FFF00', '#FF0000',
    '#8B4513', '#2F4F4F', '#D2691E', '#FF6347', '#40E0D0', '#EE82EE', '#F0E68C',
    '#DDA0DD', '#B0C4DE', '#FFA07A', '#20B2AA', '#87CEEB', '#778899', '#B0E0E6',
    '#FFB6C1', '#FFA500', '#FF69B4', '#CD5C5C', '#4B0082', '#FF4500', '#2E8B57',
    '#DAA520', '#D2691E', '#5F9EA0', '#7FFF00', '#D2691E', '#FF7F50', '#6495ED',
    '#DC143C', '#00FFFF', '#00008B', '#008B8B', '#B8860B', '#A9A9A9', '#006400',
    '#BDB76B', '#8B008B', '#556B2F', '#FF8C00', '#9932CC', '#8B0000', '#E9967A',
    '#8FBC8F', '#483D8B', '#2F4F4F', '#00CED1', '#9400D3', '#FF1493', '#00BFFF',
    '#696969', '#1E90FF', '#B22222', '#FFFAF0', '#228B22', '#FF00FF', '#DCDCDC',
    '#F8F8FF', '#FFD700', '#DAA520', '#808080', '#008000', '#ADFF2F', '#F0FFF0',
    '#FF69B4', '#CD5C5C', '#4B0082', '#FFFFF0', '#F0E68C', '#E6E6FA', '#FFF0F5',
    '#7CFC00', '#FFFACD', '#ADD8E6', '#F08080', '#E0FFFF', '#FAFAD2', '#D3D3D3',
    '#90EE90', '#FFB6C1', '#FFA07A', '#20B2AA', '#87CEFA', '#778899', '#B0C4DE',
    '#FFFFE0', '#00FF00', '#32CD32', '#FAF0E6', '#FF00FF', '#800000', '#66CDAA',
    '#0000CD', '#BA55D3', '#9370DB', '#3CB371', '#7B68EE', '#00FA9A', '#48D1CC',
    '#C71585', '#191970', '#F5FFFA', '#FFE4E1', '#FFE4B5', '#FFDEAD', '#000080',
    '#FDF5E6', '#808000', '#6B8E23', '#FFA500', '#FF4500', '#DA70D6', '#EEE8AA',
    '#98FB98', '#AFEEEE', '#DB7093', '#FFEFD5', '#FFDAB9', '#CD853F', '#FFC0CB',
    '#DDA0DD', '#B0E0E6', '#BC8F8F', '#4169E1', '#8B4513', '#FA8072', '#F4A460',
    '#2E8B57', '#FFF5EE', '#A0522D', '#C0C0C0', '#87CEEB', '#6A5ACD', '#708090',
    '#FFFAFA', '#00FF7F', '#4682B4', '#D2B48C', '#008080', '#D8BFD8', '#FF6347',
    '#40E0D0', '#EE82EE', '#F5DEB3', '#FFFFFF', '#F5F5F5', '#FFFF00', '#9ACD32'
  ];

  const sastaAnimations = {
    wiggle: {
      x: [0, -5, 5, -5, 5, 0],
      y: [0, -3, 3, -3, 3, 0],
      rotate: [0, -3, 3, -3, 3, 0],
      transition: { duration: 0.5, repeat: Infinity }
    },
    rainbow: {
      color: worldColors,
      transition: { duration: 0.1, repeat: Infinity }
    },
    shake: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.2, repeat: Infinity }
    },
    bounce: {
      y: [0, -20, 0],
      transition: { duration: 0.5, repeat: Infinity }
    }
  };

  const renderArnabTab = () => (
    <div className="min-h-screen p-4" style={{ background: `linear-gradient(45deg, ${worldColors.slice(0, 10).join(', ')})` }}>
      <motion.div
        initial={{ scale: 0, rotate: 360 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 2 }}
        className="text-center mb-8"
      >
        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-4"
          style={{ 
            fontFamily: 'Comic Sans MS, cursive',
            textShadow: `3px 3px 0 ${worldColors[0]}, -3px -3px 0 ${worldColors[1]}, 3px -3px 0 ${worldColors[2]}, -3px 3px 0 ${worldColors[3]}`,
            color: worldColors[Math.floor(Math.random() * worldColors.length)]
          }}
          animate={sastaAnimations.rainbow}
        >
          🌈 ARNAB'S BODY PARTS STORE 🌈
        </motion.h1>
        <motion.p 
          className="text-2xl md:text-3xl font-bold"
          style={{ 
            fontFamily: 'Comic Sans MS, cursive',
            color: worldColors[Math.floor(Math.random() * worldColors.length)],
            backgroundColor: worldColors[Math.floor(Math.random() * worldColors.length)],
            padding: '10px',
            border: `5px dashed ${worldColors[Math.floor(Math.random() * worldColors.length)]}`
          }}
          animate={sastaAnimations.wiggle}
        >
          💥 GET YOUR ARNAB ORIGINALS NOW! 💥
        </motion.p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {arnabBodyParts.map((part, index) => {
          const Icon = part.icon;
          const randomColor1 = worldColors[Math.floor(Math.random() * worldColors.length)];
          const randomColor2 = worldColors[Math.floor(Math.random() * worldColors.length)];
          const randomColor3 = worldColors[Math.floor(Math.random() * worldColors.length)];
          
          return (
            <motion.div
              key={part.id}
              initial={{ 
                scale: 0, 
                rotate: Math.random() * 720,
                x: Math.random() * 200 - 100,
                y: Math.random() * 200 - 100
              }}
              animate={{ 
                scale: 1, 
                rotate: 0,
                x: 0,
                y: 0
              }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring"
              }}
              whileHover={{
                scale: 1.1,
                rotate: 5,
                boxShadow: `0 0 30px ${randomColor1}`,
                border: `3px solid ${randomColor2}`
              }}
              className="relative"
            >
              <Card 
                className="overflow-hidden border-4"
                style={{ 
                  backgroundColor: randomColor1,
                  borderColor: randomColor2,
                  boxShadow: `0 0 20px ${randomColor3}`,
                  transform: `rotate(${Math.random() * 4 - 2}deg)`
                }}
              >
                <div 
                  className="h-32 flex items-center justify-center relative"
                  style={{ backgroundColor: randomColor2 }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                      color: worldColors
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <Icon 
                      className="w-16 h-16" 
                      style={{ 
                        color: randomColor3,
                        filter: `drop-shadow(0 0 10px ${randomColor1})`,
                        transform: `rotate(${Math.random() * 45}deg)`
                      }} 
                    />
                  </motion.div>
                  <motion.div
                    className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold"
                    animate={sastaAnimations.bounce}
                    style={{ backgroundColor: '#FFD700', color: '#000' }}
                  >
                    ARNAB ORIGINAL
                  </motion.div>
                </div>
                
                <CardContent className="p-4" style={{ backgroundColor: randomColor3 }}>
                  <motion.h3 
                    className="text-lg font-bold mb-2"
                    style={{ 
                      fontFamily: 'Comic Sans MS, cursive',
                      color: randomColor1,
                      textShadow: `1px 1px 2px ${randomColor2}`
                    }}
                    animate={sastaAnimations.shake}
                  >
                    {part.name}
                  </motion.h3>
                  <motion.div 
                    className="text-2xl font-black mb-3"
                    style={{ 
                      fontFamily: 'Comic Sans MS, cursive',
                      color: randomColor2,
                      backgroundColor: randomColor1,
                      padding: '5px',
                      textAlign: 'center',
                      border: `2px solid ${randomColor3}`
                    }}
                  >
                    ₹{part.price.toLocaleString()}
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button 
                      className="w-full font-bold text-white"
                      style={{ 
                        fontFamily: 'Comic Sans MS, cursive',
                        backgroundColor: randomColor1,
                        borderColor: randomColor2,
                        borderWidth: '3px',
                        borderStyle: 'dashed'
                      }}
                    >
                      🛒 BUY NOW! 🛒
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="mt-12 text-center p-8 rounded-lg"
        style={{
          background: `linear-gradient(90deg, ${worldColors.slice(20, 30).join(', ')})`,
          border: `5px solid ${worldColors[5]}`
        }}
        animate={sastaAnimations.wiggle}
      >
        <motion.h2 
          className="text-4xl font-bold mb-4"
          style={{ 
            fontFamily: 'Comic Sans MS, cursive',
            color: worldColors[Math.floor(Math.random() * worldColors.length)],
            textShadow: `2px 2px 4px ${worldColors[Math.floor(Math.random() * worldColors.length)]}`
          }}
        >
          🎉 SPECIAL ARNAB OFFER! 🎉
        </motion.h2>
        <motion.p 
          className="text-xl font-bold"
          style={{ 
            fontFamily: 'Comic Sans MS, cursive',
            color: worldColors[Math.floor(Math.random() * worldColors.length)],
            backgroundColor: worldColors[Math.floor(Math.random() * worldColors.length)],
            padding: '10px'
          }}
        >
          BUY 3 ARNAB PARTS, GET 1 FREE ARNAB SOUL! 💫
        </motion.p>
      </motion.div>
    </div>
  );

  const renderHomeContent = () => (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.section
        className="relative py-20 px-4 text-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring' }}
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Sribatsa's Store</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">Premium Body Parts Since 2024</p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="lg" 
              className="bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg"
              onClick={() => onNavigate('products')}
            >
              Shop Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Package, title: 'Premium Quality', desc: 'Only the finest body parts' },
              { icon: Users, title: 'Expert Curated', desc: 'Handpicked by specialists' },
              { icon: TrendingUp, title: 'Best Prices', desc: 'Unbeatable value guaranteed' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="text-center p-6">
                  <feature.icon className="w-12 h-12 mx-auto mb-4 text-black" />
                  <h3 className="text-xl font-serif font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Navigation Tabs */}
      <div className="sticky top-0 z-50 bg-white border-b-4 border-black">
        <div className="flex justify-center space-x-4 p-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={activeTab === 'home' ? 'default' : 'outline'}
              onClick={() => setActiveTab('home')}
              className={`px-6 py-3 font-bold ${activeTab === 'home' ? 'bg-black text-white' : ''}`}
            >
              🏠 Home
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant={activeTab === 'arnab' ? 'default' : 'outline'}
              onClick={() => setActiveTab('arnab')}
              className={`px-6 py-3 font-bold ${activeTab === 'arnab' ? 'bg-black text-white' : ''}`}
              style={{
                background: activeTab === 'arnab' ? `linear-gradient(90deg, ${worldColors.slice(0, 5).join(', ')})` : '',
                color: activeTab === 'arnab' ? 'white' : ''
              }}
            >
              🌈 Arnab's Body Parts
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'home' ? renderHomeContent() : renderArnabTab()}
    </div>
  );
};