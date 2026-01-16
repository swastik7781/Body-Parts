import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Zap, Hand, Eye, Heart, Star, ShoppingCart, Filter, Droplets, Sparkles, Crown, Flame, Zap as Lightning, Wind, Sun, Moon } from 'lucide-react';

interface ProductsPageProps {
  onNavigate: (page: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const allProducts = [
    { id: 1, name: 'Premium Hair', price: 2499, icon: Zap, category: 'hair', rating: 4.9 },
    { id: 2, name: 'Luxury Hand', price: 4999, icon: Hand, category: 'hand', rating: 4.8 },
    { id: 3, name: 'Designer Nails', price: 1499, icon: Eye, category: 'nails', rating: 4.7 },
    { id: 4, name: 'Perfect Eyebrow', price: 999, icon: Heart, category: 'eyebrow', rating: 4.6 },
    { id: 5, name: 'Premium Tongue', price: 1999, icon: Star, category: 'tongue', rating: 4.5 },
    { id: 6, name: 'Silky Hair Bundle', price: 3499, icon: Zap, category: 'hair', rating: 5.0 },
    { id: 7, name: 'Golden Hand Set', price: 5999, icon: Hand, category: 'hand', rating: 4.9 },
    { id: 8, name: 'Crystal Nails', price: 2499, icon: Eye, category: 'nails', rating: 4.8 },
    { id: 9, name: 'Natural Eyebrow Kit', price: 1299, icon: Heart, category: 'eyebrow', rating: 4.7 },
  ];

  const shreeyaProducts = [
    { id: 101, name: "Shreeya's Paani", price: 9999, icon: Droplets, category: 'shreeya', rating: 5.0, special: true },
    { id: 102, name: "Arnab X Shreeya's Water", price: 14999, icon: Droplets, category: 'shreeya', rating: 5.0, special: true },
    { id: 103, name: "Shreeya's Teeth", price: 7999, icon: Sparkles, category: 'shreeya', rating: 4.9, special: true },
    { id: 104, name: "Shreeya's Golden Hair", price: 19999, icon: Crown, category: 'shreeya', rating: 5.0, special: true },
    { id: 105, name: "Shreeya's Divine Hands", price: 24999, icon: Hand, category: 'shreeya', rating: 5.0, special: true },
  ];

  const abhijeetProducts = [
    { id: 201, name: "Abhijeet's Fire Breath", price: 19999, icon: Flame, category: 'abhijeet', rating: 5.0, special: true },
    { id: 202, name: "Abhijeet's Lightning Strike", price: 29999, icon: Lightning, category: 'abhijeet', rating: 5.0, special: true },
    { id: 203, name: "Abhijeet's Hurricane Wind", price: 24999, icon: Wind, category: 'abhijeet', rating: 5.0, special: true },
    { id: 204, name: "Abhijeet's Solar Flare", price: 34999, icon: Sun, category: 'abhijeet', rating: 5.0, special: true },
    { id: 205, name: "Abhijeet's Lunar Power", price: 39999, icon: Moon, category: 'abhijeet', rating: 5.0, special: true },
    { id: 206, name: "Abhijeet's Quantum Brain", price: 99999, icon: Zap, category: 'abhijeet', rating: 5.0, special: true },
    { id: 207, name: "Abhijeet's Infinity Eyes", price: 49999, icon: Eye, category: 'abhijeet', rating: 5.0, special: true },
    { id: 208, name: "Abhijeet's Thunder Heart", price: 59999, icon: Heart, category: 'abhijeet', rating: 5.0, special: true },
  ];

  const categories = ['All', 'Hair', 'Hand', 'Nails', 'Eyebrow', 'Tongue', 'Shreeya', 'Abhijeet'];

  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const displayProducts = selectedCategory === 'All' 
    ? allProducts 
    : selectedCategory === 'Shreeya' 
    ? shreeyaProducts
    : selectedCategory === 'Abhijeet'
    ? abhijeetProducts
    : allProducts.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  // Crazy animation variants for "Shreeya"
  const shreeyaLetterVariants = {
    initial: { scale: 1, rotate: 0, color: '#000000' },
    hover: {
      scale: [1, 1.5, 1],
      rotate: [0, 180, 360],
      color: ['#000000', '#D4AF37', '#FF69B4', '#00CED1', '#FFD700', '#000000'],
      transition: {
        duration: 0.5,
        repeat: Infinity,
        repeatType: 'reverse'
      }
    }
  };

  // EVEN CRAZIER animation variants for "Abhijeet"
  const abhijeetLetterVariants = {
    initial: { 
      scale: 1, 
      rotate: 0, 
      color: '#000000',
      skewX: 0,
      skewY: 0,
    },
    hover: {
      scale: [1, 2, 0.5, 1.5, 1],
      rotate: [0, 360, -360, 720, 0],
      color: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3', '#FF0000'],
      skewX: [0, 15, -15, 0],
      skewY: [0, -10, 10, 0],
      transition: {
        duration: 0.3,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: "easeInOut"
      }
    }
  };

  const shreeyaLetters = ['S', 'h', 'r', 'e', 'e', 'y', 'a'];
  const abhijeetLetters = ['A', 'b', 'h', 'i', 'j', 'e', 'e', 't'];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">All Products</h1>
          <p className="text-xl text-gray-600">Browse our complete collection</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((category) => (
            <motion.div key={category} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className={selectedCategory === category ? 'bg-black hover:bg-gray-800' : ''}
              >
                {category === 'Shreeya' ? (
                  <span className="flex items-center gap-1">
                    {shreeyaLetters.map((letter, index) => (
                      <motion.span
                        key={index}
                        variants={shreeyaLetterVariants}
                        initial="initial"
                        whileHover="hover"
                        className="inline-block"
                        style={{ display: 'inline-block' }}
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </span>
                ) : category === 'Abhijeet' ? (
                  <span className="flex items-center gap-1">
                    {abhijeetLetters.map((letter, index) => (
                      <motion.span
                        key={index}
                        variants={abhijeetLetterVariants}
                        initial="initial"
                        whileHover="hover"
                        className="inline-block"
                        style={{ display: 'inline-block' }}
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </span>
                ) : (
                  category
                )}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Special Shreeya Section Header */}
        {selectedCategory === 'Shreeya' && (
          <motion.div
            className="mb-12 text-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: 'spring' }}
          >
            <motion.div
              className="inline-block"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              <h2 className="text-6xl md:text-8xl font-serif font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
                {shreeyaLetters.map((letter, index) => (
                  <motion.span
                    key={index}
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 360],
                      color: ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.1,
                      repeatType: 'reverse'
                    }}
                    className="inline-block"
                    style={{ display: 'inline-block' }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </h2>
            </motion.div>
            <motion.p
              className="text-2xl text-gray-600 mt-4"
              animate={{
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              ✨ Exclusive Premium Collection ✨
            </motion.p>
          </motion.div>
        )}

        {/* EVEN CRAZIER Abhijeet Section Header */}
        {selectedCategory === 'Abhijeet' && (
          <motion.div
            className="mb-12 text-center relative"
            initial={{ scale: 0, rotate: -720, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 2, type: 'spring', damping: 5 }}
          >
            {/* Crazy background effects */}
            <motion.div
              className="absolute inset-0 z-0"
              animate={{
                background: [
                  'radial-gradient(circle, rgba(255,0,0,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(255,127,0,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(255,255,0,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(0,255,0,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(0,0,255,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(75,0,130,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(148,0,211,0.1) 0%, transparent 70%)',
                  'radial-gradient(circle, rgba(255,0,0,0.1) 0%, transparent 70%)',
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            />
            
            <motion.div
              className="inline-block relative z-10"
              animate={{
                y: [0, -20, 20, -20, 0],
                rotate: [0, 10, -10, 10, 0],
                scale: [1, 1.1, 0.9, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              <h2 className="text-7xl md:text-9xl font-serif font-bold bg-gradient-to-r from-red-600 via-orange-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
                {abhijeetLetters.map((letter, index) => (
                  <motion.span
                    key={index}
                    animate={{
                      scale: [1, 1.5, 0.5, 1.3, 1],
                      rotate: [0, 720, -720, 360, 0],
                      color: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3', '#FF0000'],
                      skewX: [0, 20, -20, 0],
                      skewY: [0, -15, 15, 0],
                      textShadow: [
                        '0 0 10px rgba(255,0,0,0.5)',
                        '0 0 20px rgba(255,127,0,0.5)',
                        '0 0 30px rgba(255,255,0,0.5)',
                        '0 0 40px rgba(0,255,0,0.5)',
                        '0 0 50px rgba(0,0,255,0.5)',
                        '0 0 60px rgba(75,0,130,0.5)',
                        '0 0 70px rgba(148,0,211,0.5)',
                        '0 0 10px rgba(255,0,0,0.5)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.1,
                      repeatType: 'reverse',
                      ease: "easeInOut"
                    }}
                    className="inline-block"
                    style={{ 
                      display: 'inline-block',
                      filter: 'drop-shadow(0 0 20px rgba(255,0,0,0.5))'
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </h2>
            </motion.div>
            
            <motion.p
              className="text-3xl text-gray-600 mt-6 relative z-10"
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              🔥⚡🌪️☀️🌙 QUANTUM COSMIC COLLECTION 🔥⚡🌪️☀️🌙
            </motion.p>
          </motion.div>
        )}

        {/* Products Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {displayProducts.map((product, index) => {
            const Icon = product.icon;
            const isShreeyaProduct = product.category === 'shreeya';
            const isAbhijeetProduct = product.category === 'abhijeet';
            
            return (
              <motion.div
                key={product.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  scale: isShreeyaProduct || isAbhijeetProduct ? 1.05 : 1.02,
                  rotate: isShreeyaProduct || isAbhijeetProduct ? [0, 2, -2, 0] : 0
                }}
              >
                <Card className={`overflow-hidden hover:shadow-xl transition-all ${
                  isShreeyaProduct ? 'border-2 border-gradient-to-r from-purple-400 to-pink-400' : 
                  isAbhijeetProduct ? 'border-2 border-gradient-to-r from-red-400 via-yellow-400 to-blue-400' : ''
                }`}>
                  {(isShreeyaProduct || isAbhijeetProduct) && (
                    <motion.div
                      className={`absolute top-4 right-4 z-10 text-white px-3 py-1 rounded-full text-sm font-bold ${
                        isShreeyaProduct 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                          : 'bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500'
                      }`}
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: 'reverse'
                      }}
                    >
                      {isShreeyaProduct ? 'EXCLUSIVE' : 'COSMIC'}
                    </motion.div>
                  )}
                  
                  <div className={`h-48 bg-gradient-to-br flex items-center justify-center relative ${
                    isShreeyaProduct 
                      ? 'from-purple-100 via-pink-100 to-yellow-100' 
                      : isAbhijeetProduct
                      ? 'from-red-100 via-orange-100 via-yellow-100 via-green-100 via-blue-100 to-purple-100'
                      : 'from-gray-100 to-gray-200'
                  }`}>
                    {(isShreeyaProduct || isAbhijeetProduct) && (
                      <motion.div
                        className="absolute inset-0 opacity-20"
                        animate={{
                          background: isShreeyaProduct ? [
                            'linear-gradient(45deg, #8B5CF6, #EC4899)',
                            'linear-gradient(45deg, #EC4899, #F59E0B)',
                            'linear-gradient(45deg, #F59E0B, #10B981)',
                            'linear-gradient(45deg, #10B981, #3B82F6)',
                            'linear-gradient(45deg, #3B82F6, #8B5CF6)',
                          ] : [
                            'linear-gradient(45deg, #FF0000, #FF7F00)',
                            'linear-gradient(45deg, #FF7F00, #FFFF00)',
                            'linear-gradient(45deg, #FFFF00, #00FF00)',
                            'linear-gradient(45deg, #00FF00, #0000FF)',
                            'linear-gradient(45deg, #0000FF, #4B0082)',
                            'linear-gradient(45deg, #4B0082, #9400D3)',
                            'linear-gradient(45deg, #9400D3, #FF0000)',
                          ]
                        }}
                        transition={{
                          duration: isAbhijeetProduct ? 2 : 5,
                          repeat: Infinity,
                          repeatType: 'reverse'
                        }}
                      />
                    )}
                    <motion.div
                      animate={{ 
                        scale: isShreeyaProduct || isAbhijeetProduct ? [1, 1.3, 1] : [1, 1.1, 1],
                        rotate: isShreeyaProduct ? [0, 360] : isAbhijeetProduct ? [0, 720, -720, 0] : 0,
                      }}
                      transition={{ 
                        duration: isAbhijeetProduct ? 1 : 3, 
                        repeat: Infinity,
                        repeatType: 'reverse'
                      }}
                    >
                      <Icon 
                        className="w-16 h-16" 
                        style={{ 
                          color: isShreeyaProduct ? '#8B5CF6' : isAbhijeetProduct ? '#FF0000' : '#D4AF37',
                          filter: isShreeyaProduct ? 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.5))' : 
                                 isAbhijeetProduct ? 'drop-shadow(0 0 20px rgba(255, 0, 0, 0.8))' : 'none'
                        }} 
                      />
                    </motion.div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`text-xl font-serif font-bold ${
                        isShreeyaProduct ? 'text-purple-600' : isAbhijeetProduct ? 'text-red-600' : ''
                      }`}>
                        {product.name.includes('Shreeya') ? (
                          <span>
                            {product.name.split(' ').map((word, wordIndex) => (
                              word === 'Shreeya' ? (
                                <motion.span
                                  key={wordIndex}
                                  animate={{
                                    color: ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'],
                                    scale: [1, 1.1, 1],
                                  }}
                                  transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    repeatType: 'reverse'
                                  }}
                                  className="inline-block"
                                >
                                  {word}{' '}
                                </motion.span>
                              ) : (
                                <span key={wordIndex}>{word} </span>
                              )
                            ))}
                          </span>
                        ) : product.name.includes('Abhijeet') ? (
                          <span>
                            {product.name.split(' ').map((word, wordIndex) => (
                              word === 'Abhijeet' ? (
                                <motion.span
                                  key={wordIndex}
                                  animate={{
                                    color: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3', '#FF0000'],
                                    scale: [1, 1.3, 0.7, 1.2, 1],
                                    rotate: [0, 180, -180, 0],
                                    skewX: [0, 10, -10, 0],
                                  }}
                                  transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    repeatType: 'reverse'
                                  }}
                                  className="inline-block"
                                >
                                  {word}{' '}
                                </motion.span>
                              ) : (
                                <span key={wordIndex}>{word} </span>
                              )
                            ))}
                          </span>
                        ) : (
                          product.name
                        )}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{product.rating}</span>
                      </div>
                    </div>
                    <div className={`text-2xl font-bold mb-4 ${
                      isShreeyaProduct ? 'text-purple-600' : isAbhijeetProduct ? 'text-red-600' : ''
                    }`} style={{ 
                      color: isShreeyaProduct ? '#8B5CF6' : isAbhijeetProduct ? '#FF0000' : '#D4AF37' 
                    }}>
                      ₹{product.price}
                    </div>
                    <Button
                      className={`w-full ${
                        isShreeyaProduct 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' 
                          : isAbhijeetProduct
                          ? 'bg-gradient-to-r from-red-600 via-orange-500 via-yellow-500 via-green-500 via-blue-500 to-purple-600 hover:from-red-700 hover:via-orange-600 hover:via-yellow-600 hover:via-green-600 hover:via-blue-600 hover:to-purple-700'
                          : 'bg-black hover:bg-gray-800'
                      }`}
                      whileHover={{ 
                        scale: 1.02,
                        rotate: isShreeyaProduct || isAbhijeetProduct ? [0, 2, -2, 0] : 0
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {isShreeyaProduct ? 'Get Exclusive' : isAbhijeetProduct ? 'Get Cosmic' : 'Add to Cart'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Floating Shreeya Elements */}
        {selectedCategory === 'Shreeya' && (
          <>
            <motion.div
              className="fixed top-20 left-10 z-0 opacity-30 pointer-events-none"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Shreeya
              </div>
            </motion.div>
            
            <motion.div
              className="fixed top-40 right-10 z-0 opacity-30 pointer-events-none"
              animate={{
                x: [0, -100, 0],
                y: [0, 50, 0],
                rotate: [360, 180, 0],
                scale: [1.5, 1, 1.5],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 2
              }}
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-yellow-600 bg-clip-text text-transparent">
                Shreeya
              </div>
            </motion.div>
            
            <motion.div
              className="fixed bottom-20 left-20 z-0 opacity-30 pointer-events-none"
              animate={{
                x: [50, -50, 50],
                y: [0, -30, 0],
                rotate: [0, -360, 0],
                scale: [1, 2, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 4
              }}
            >
              <div className="text-5xl font-bold bg-gradient-to-r from-yellow-600 to-green-600 bg-clip-text text-transparent">
                Shreeya
              </div>
            </motion.div>
          </>
        )}

        {/* EVEN CRAZIER Floating Abhijeet Elements */}
        {selectedCategory === 'Abhijeet' && (
          <>
            <motion.div
              className="fixed top-20 left-10 z-0 opacity-40 pointer-events-none"
              animate={{
                x: [0, 200, -100, 100, 0],
                y: [0, -100, 50, -50, 0],
                rotate: [0, 720, -720, 1440, 0],
                scale: [1, 2, 0.5, 1.5, 1],
                skewX: [0, 30, -30, 0],
                skewY: [0, -20, 20, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: "easeInOut"
              }}
            >
              <div className="text-5xl font-bold bg-gradient-to-r from-red-600 via-orange-500 via-yellow-500 via-green-500 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
                Abhijeet
              </div>
            </motion.div>
            
            <motion.div
              className="fixed top-40 right-10 z-0 opacity-40 pointer-events-none"
              animate={{
                x: [0, -200, 100, -100, 0],
                y: [0, 100, -50, 50, 0],
                rotate: [-720, 720, -1440, 720, 0],
                scale: [2, 0.5, 1.5, 0.8, 2],
                skewX: [0, -30, 30, 0],
                skewY: [0, 20, -20, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 1,
                ease: "easeInOut"
              }}
            >
              <div className="text-4xl font-bold bg-gradient-to-l from-purple-600 via-blue-500 via-green-500 via-yellow-500 via-orange-500 to-red-600 bg-clip-text text-transparent animate-pulse">
                Abhijeet
              </div>
            </motion.div>
            
            <motion.div
              className="fixed bottom-20 left-20 z-0 opacity-40 pointer-events-none"
              animate={{
                x: [100, -100, 200, -200, 100],
                y: [0, -150, 75, -75, 0],
                rotate: [1440, -1440, 2880, -2880, 0],
                scale: [0.5, 2.5, 1, 3, 0.5],
                skewX: [30, -30, 15, -15, 30],
                skewY: [-20, 20, -10, 10, -20],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 2,
                ease: "easeInOut"
              }}
            >
              <div className="text-6xl font-bold bg-gradient-to-t from-yellow-600 via-green-500 via-blue-500 via-indigo-500 via-purple-500 to-red-600 bg-clip-text text-transparent animate-pulse">
                Abhijeet
              </div>
            </motion.div>

            <motion.div
              className="fixed top-60 left-1/2 z-0 opacity-30 pointer-events-none"
              animate={{
                x: [0, 150, -150, 0],
                y: [0, -75, 75, 0],
                rotate: [0, 360, -360, 0],
                scale: [1, 1.8, 0.3, 1.8, 1],
                opacity: [0.3, 0.7, 0.2, 0.8, 0.3],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 3,
                ease: "easeInOut"
              }}
            >
              <div className="text-4xl font-bold bg-gradient-to-br from-red-500 to-purple-500 bg-clip-text text-transparent">
                ABHIJEET
              </div>
            </motion.div>

            <motion.div
              className="fixed bottom-40 right-20 z-0 opacity-35 pointer-events-none"
              animate={{
                x: [-100, 100, -200, 200, -100],
                y: [50, -100, 150, -50, 50],
                rotate: [-360, 720, -1080, 1440, -360],
                scale: [1.5, 0.7, 2, 0.5, 1.5],
                skewX: [-20, 25, -30, 20, -20],
                skewY: [15, -25, 20, -15, 15],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: 4,
                ease: "easeInOut"
              }}
            >
              <div className="text-3xl font-bold bg-gradient-to-tr from-orange-500 via-green-500 to-blue-500 bg-clip-text text-transparent">
                Abhijeet
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};