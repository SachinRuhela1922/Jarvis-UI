import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Monitor, Cpu, Zap, Gauge } from 'lucide-react';

export const PerformancePanel = () => {
  const { setFps } = useAppStore();
  const [metrics, setMetrics] = useState({
    fps: 60,
    memory: 0,
    cpu: 0,
    gpu: 0,
  });

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const measurePerformance = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        
        // Simulate other metrics (in real app, these would be actual measurements)
        const memory = Math.random() * 50 + 30; // MB
        const cpu = Math.random() * 30 + 20; // %
        const gpu = Math.random() * 40 + 30; // %
        
        setMetrics({ fps, memory, cpu, gpu });
        setFps(fps);
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measurePerformance);
    };

    measurePerformance();
  }, [setFps]);

  const getPerformanceColor = (value: number, thresholds: { good: number; warning: number }) => {
    if (value >= thresholds.good) return 'text-hud-green';
    if (value >= thresholds.warning) return 'text-yellow-500';
    return 'text-red-500';
  };

  const MetricCard = ({ 
    icon: Icon, 
    label, 
    value, 
    unit, 
    color 
  }: { 
    icon: any; 
    label: string; 
    value: number; 
    unit: string; 
    color: string; 
  }) => (
    <motion.div
      className="hud-panel p-3 min-w-[120px]"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} className={color} />
        <span className="text-xs text-muted-foreground uppercase tracking-wide">
          {label}
        </span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className={`text-lg font-mono font-bold ${color}`}>
          {typeof value === 'number' ? value.toFixed(1) : value}
        </span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 mb-2">
          <Monitor size={16} className="text-electric-blue" />
          <span className="text-sm font-medium text-electric-blue">PERFORMANCE</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <MetricCard
            icon={Gauge}
            label="FPS"
            value={metrics.fps}
            unit="fps"
            color={getPerformanceColor(metrics.fps, { good: 55, warning: 30 })}
          />
          
          <MetricCard
            icon={Cpu}
            label="CPU"
            value={metrics.cpu}
            unit="%"
            color={getPerformanceColor(100 - metrics.cpu, { good: 70, warning: 50 })}
          />
          
          <MetricCard
            icon={Zap}
            label="GPU"
            value={metrics.gpu}
            unit="%"
            color={getPerformanceColor(100 - metrics.gpu, { good: 60, warning: 40 })}
          />
          
          <MetricCard
            icon={Monitor}
            label="MEM"
            value={metrics.memory}
            unit="MB"
            color={getPerformanceColor(100 - metrics.memory, { good: 50, warning: 30 })}
          />
        </div>
      </div>
    </motion.div>
  );
};