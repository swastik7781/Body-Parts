import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { ShoppingCart, Menu, X, Home, Package, User, FileText, HelpCircle, ExternalLink, Sparkles } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  onCartToggle: () => void;
  currentPage: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onCartToggle, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: 'Home', page: 'home', icon: <Home className="w-4 h-4" /> },
    { name: 'Products', page: 'products', icon: <Package className="w-4 h-4" /> },
    { name: 'About', page: 'about', icon: <User className="w-4 h-4" /> },
    { name: 'Blog', page: 'blog', icon: <FileText className="w-4 h-4" /> },
    { name: 'FAQ', page: 'faq', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  const handleLogoClick = () => {
    window.open('https://sribatsa.vercel.app', '_blank');
  };

  // Crazy animation for Shreeya in header
  const shreeyaLetters = ['S', 'h', 'r', 'e', 'e', 'y', 'a'];

  return (
    <motion.header 
      className="sticky top-0 z-40 bg-white border-b border-gray-200"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center cursor-pointer group"
            onClick={handleLogoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <h1 className="text-2xl md:text-3xl font-serif font-bold">
              <span className="text-black group-hover:text-gray-700 transition-colors">Sribatsa</span>
              <div className="flex items-center gap-1">
                <span className="block text-sm md:text-base font-sans font-normal text-gray-600 group-hover:text-gray-500 transition-colors">
                  powered by Swastik
                </span>
                <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </div>
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`flex items-center gap-2 font-medium transition-colors ${
                  currentPage === item.page ? 'text-black' : 'text-gray-600 hover:text-black'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.icon}
                {item.name}
              </motion.button>
            ))}
            
            {/* Special Shreeya Button */}
            <motion.button
              onClick={() => onNavigate('products')}
              className="flex items-center gap-2 font-medium text-purple-600 hover:text-purple-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Sparkles className="w-4 h-4" />
              <span className="flex items-center">
                {shreeyaLetters.map((letter, index) => (
                  <motion.span
                    key={index}
                    animate={{
                      color: ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.1,
                      repeatType: 'reverse'
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            </motion.button>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                onClick={onCartToggle}
                variant="outline"
                className="relative p-2"
              >
                <ShoppingCart className="w-5 h-5" />
              </Button>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden py-4 border-t border-gray-200"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <nav className="flex flex-col space-y-2">
                <motion.button
                  onClick={handleLogoClick}
                  className="flex items-center gap-2 px-4 py-2 font-medium text-gray-600 hover:text-black transition-colors"
                  whileHover={{ scale: 1.02, x: 10 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Sribatsa.com
                </motion.button>
                {navItems.map((item) => (
                  <motion.button
                    key={item.page}
                    onClick={() => {
                      onNavigate(item.page);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
                      currentPage === item.page ? 'text-black bg-gray-100' : 'text-gray-600 hover:text-black'
                    }`}
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.icon}
                    {item.name}
                  </motion.button>
                ))}
                
                {/* Mobile Shreeya Button */}
                <motion.button
                  onClick={() => {
                    onNavigate('products');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-4 py-2 font-medium text-purple-600 hover:text-purple-700 transition-colors"
                  whileHover={{ scale: 1.02, x: 10 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="flex items-center">
                    {shreeyaLetters.map((letter, index) => (
                      <motion.span
                        key={index}
                        animate={{
                          color: ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.1,
                          repeatType: 'reverse'
                        }}
                        className="inline-block text-sm"
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </span>
                </motion.button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};