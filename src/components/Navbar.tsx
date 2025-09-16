import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { 
  Brain, 
  Home, 
  Play, 
  Layers3, 
  BarChart3, 
  Search, 
  Menu, 
  X 
} from 'lucide-react';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Demo', href: '/demo', icon: Play },
    { name: 'Features', href: '/features', icon: Layers3 },
    { name: 'Visualizer', href: '/visualizer', icon: BarChart3 },
  ];

  const isActive = (href: string) => location.pathname === href;

  const navItemVariants = {
    idle: { scale: 1, y: 0 },
    hover: { scale: 1.05, y: -2 }
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, height: 0 },
    open: { opacity: 1, height: 'auto' }
  };

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-30 glass-panel border-b border-electric-blue/30"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center pulse-glow"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <Brain size={20} className="text-primary-foreground" />
            </motion.div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              JARVIS AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  variants={navItemVariants}
                  whileHover="hover"
                  initial="idle"
                >
                  <Link to={item.href}>
                    <Button
                      variant="ghost"
                      className={`command-button ${
                        isActive(item.href) 
                          ? 'bg-electric-blue/20 border-electric-blue/50' 
                          : ''
                      }`}
                    >
                      <Icon size={16} className="mr-2" />
                      {item.name}
                    </Button>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Search & Mobile Menu */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <motion.div variants={navItemVariants} whileHover="hover" initial="idle">
              <Button variant="ghost" size="sm" className="command-button h-8 w-8 p-0">
                <Search size={16} />
              </Button>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="command-button h-8 w-8 p-0"
              >
                {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-electric-blue/30"
            >
              <div className="py-2 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? 'text-electric-blue bg-electric-blue/10'
                          : 'text-foreground hover:text-electric-blue hover:bg-electric-blue/5'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};