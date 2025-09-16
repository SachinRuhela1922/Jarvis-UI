import { ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { CommandPanel } from './CommandPanel';
import { PerformancePanel } from './PerformancePanel';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: ReactNode;
  showHero?: boolean;
}

export const Layout = ({ children, showHero = false }: LayoutProps) => {
  const { isDarkMode, isPresentationMode, showPerformancePanel } = useAppStore();

  // Apply theme class to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    document.documentElement.classList.toggle('light', !isDarkMode);
  }, [isDarkMode]);

  // Hide UI in presentation mode
  useEffect(() => {
    document.body.style.overflow = isPresentationMode ? 'hidden' : 'auto';
  }, [isPresentationMode]);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className={`min-h-screen bg-gradient-hero ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Cyber Grid Background */}
      <div className="fixed inset-0 cyber-grid opacity-20 pointer-events-none" />
      
      {/* Navigation - Hidden in presentation mode */}
      <AnimatePresence>
        {!isPresentationMode && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Navbar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Panel - Hidden in presentation mode */}
      <AnimatePresence>
        {!isPresentationMode && <CommandPanel />}
      </AnimatePresence>

      {/* Performance Panel */}
      <AnimatePresence>
        {showPerformancePanel && !isPresentationMode && <PerformancePanel />}
      </AnimatePresence>

      {/* Main Content */}
      <motion.main
        className={`relative ${showHero ? 'min-h-screen' : 'pt-20'}`}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.main>

      {/* Presentation Mode Indicator */}
      <AnimatePresence>
        {isPresentationMode && (
          <motion.div
            className="fixed top-6 right-6 z-50 hud-panel px-4 py-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-hud-green rounded-full animate-pulse" />
              <span className="text-sm font-medium text-hud-green">PRESENTATION MODE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};