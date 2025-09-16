import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Button } from './ui/button';
import { 
  Mic, MicOff, 
  Monitor, MonitorSpeaker, 
  Settings, 
  BarChart3, 
  Sun, Moon, 
  Command,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const CommandPanel = () => {
  const {
    isCommandPanelOpen,
    isDarkMode,
    isVoiceEnabled,
    isDemoMode,
    isPresentationMode,
    showPerformancePanel,
    sceneIntensity,
    toggleCommandPanel,
    toggleDarkMode,
    toggleVoice,
    toggleDemo,
    togglePresentationMode,
    togglePerformancePanel,
    setSceneIntensity,
  } = useAppStore();

  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  const panelVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: -280, opacity: 0.8 }
  };

  const buttonVariants = {
    idle: { scale: 1, y: 0 },
    hover: { scale: 1.05, y: -2 }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.div
        className="fixed top-6 left-6 z-50"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={toggleCommandPanel}
          className="command-button h-10 w-10 p-0"
        >
          {isCommandPanelOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </Button>
      </motion.div>

      {/* Command Panel */}
      <AnimatePresence>
        <motion.div
          className="fixed top-0 left-0 h-full w-72 z-40 glass-panel border-r border-electric-blue/30"
          variants={panelVariants}
          animate={isCommandPanelOpen ? "open" : "closed"}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
        >
          <div className="p-6 pt-20 h-full flex flex-col space-y-6">
            {/* Header */}
            <div className="text-center">
              <motion.div
                className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center pulse-glow"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Command size={24} className="text-primary-foreground" />
              </motion.div>
              <h2 className="text-xl font-bold text-electric-blue">JARVIS</h2>
              <p className="text-sm text-muted-foreground">AI Command Center</p>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground/80 uppercase tracking-wide">
                Quick Actions
              </h3>
              
              <motion.button
                variants={buttonVariants}
                animate={hoveredButton === 'voice' ? 'hover' : 'idle'}
                onHoverStart={() => setHoveredButton('voice')}
                onHoverEnd={() => setHoveredButton(null)}
                onClick={toggleVoice}
                className={`command-button w-full flex items-center gap-3 ${
                  isVoiceEnabled ? 'bg-electric-blue/20 border-electric-blue/50' : ''
                }`}
              >
                {isVoiceEnabled ? <Mic size={16} /> : <MicOff size={16} />}
                <span>Voice {isVoiceEnabled ? 'On' : 'Off'}</span>
              </motion.button>

              <motion.button
                variants={buttonVariants}
                animate={hoveredButton === 'demo' ? 'hover' : 'idle'}
                onHoverStart={() => setHoveredButton('demo')}
                onHoverEnd={() => setHoveredButton(null)}
                onClick={toggleDemo}
                className={`command-button w-full flex items-center gap-3 ${
                  isDemoMode ? 'bg-cyber-cyan/20 border-cyber-cyan/50' : ''
                }`}
              >
                <Monitor size={16} />
                <span>Demo Mode</span>
              </motion.button>

              <motion.button
                variants={buttonVariants}
                animate={hoveredButton === 'presentation' ? 'hover' : 'idle'}
                onHoverStart={() => setHoveredButton('presentation')}
                onHoverEnd={() => setHoveredButton(null)}
                onClick={togglePresentationMode}
                className={`command-button w-full flex items-center gap-3 ${
                  isPresentationMode ? 'bg-neon-purple/20 border-neon-purple/50' : ''
                }`}
              >
                <MonitorSpeaker size={16} />
                <span>Presentation</span>
              </motion.button>
            </div>

            {/* Scene Controls */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground/80 uppercase tracking-wide">
                Scene Controls
              </h3>
              
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">Intensity</label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={sceneIntensity}
                  onChange={(e) => setSceneIntensity(parseFloat(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, hsl(var(--electric-blue)) 0%, hsl(var(--electric-blue)) ${sceneIntensity * 50}%, hsl(var(--muted)) ${sceneIntensity * 50}%, hsl(var(--muted)) 100%)`
                  }}
                />
              </div>
            </div>

            {/* System Controls */}
            <div className="space-y-3 mt-auto">
              <h3 className="text-sm font-medium text-foreground/80 uppercase tracking-wide">
                System
              </h3>
              
              <motion.button
                variants={buttonVariants}
                animate={hoveredButton === 'theme' ? 'hover' : 'idle'}
                onHoverStart={() => setHoveredButton('theme')}
                onHoverEnd={() => setHoveredButton(null)}
                onClick={toggleDarkMode}
                className="command-button w-full flex items-center gap-3"
              >
                {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
                <span>{isDarkMode ? 'Dark' : 'Light'} Mode</span>
              </motion.button>

              <motion.button
                variants={buttonVariants}
                animate={hoveredButton === 'performance' ? 'hover' : 'idle'}
                onHoverStart={() => setHoveredButton('performance')}
                onHoverEnd={() => setHoveredButton(null)}
                onClick={togglePerformancePanel}
                className={`command-button w-full flex items-center gap-3 ${
                  showPerformancePanel ? 'bg-hud-green/20 border-hud-green/50' : ''
                }`}
              >
                <BarChart3 size={16} />
                <span>Performance</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};