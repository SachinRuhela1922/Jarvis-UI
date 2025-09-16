import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stats } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Slider } from '../components/ui/slider';
import { 
  RotateCw, 
  Zap, 
  Palette, 
  Camera, 
  Download,
  Settings,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

// Enhanced 3D Visualizer Component
const VisualizerScene = ({ 
  intensity, 
  autoRotate, 
  colorScheme 
}: { 
  intensity: number; 
  autoRotate: boolean; 
  colorScheme: string; 
}) => {
  return (
    <Canvas
      shadows
      camera={{ position: [5, 5, 5], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={intensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight 
        position={[-10, 0, 5]} 
        intensity={intensity * 0.5} 
        color={colorScheme === 'blue' ? '#00bfff' : colorScheme === 'purple' ? '#9d4edd' : '#00ffff'} 
      />
      
      <Suspense fallback={null}>
        <DataVisualization intensity={intensity} colorScheme={colorScheme} />
        <Environment preset="night" />
      </Suspense>
      
      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={1}
        enablePan={true}
        enableZoom={true}
        minDistance={3}
        maxDistance={15}
      />
      
      <Stats />
    </Canvas>
  );
};

// 3D Data Visualization Component
const DataVisualization = ({ intensity, colorScheme }: { intensity: number; colorScheme: string }) => {
  // Generate sample data points
  const dataPoints = Array.from({ length: 100 }, (_, i) => ({
    x: (Math.random() - 0.5) * 10,
    y: Math.sin(i * 0.1) * 3 + (Math.random() - 0.5) * 2,
    z: (Math.random() - 0.5) * 10,
    value: Math.random()
  }));

  const getColor = () => {
    switch (colorScheme) {
      case 'blue': return '#00bfff';
      case 'purple': return '#9d4edd';
      case 'cyan': return '#00ffff';
      default: return '#00bfff';
    }
  };

  return (
    <group>
      {dataPoints.map((point, index) => (
        <mesh
          key={index}
          position={[point.x, point.y, point.z]}
          scale={[point.value * intensity, point.value * intensity, point.value * intensity]}
        >
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color={getColor()}
            emissive={getColor()}
            emissiveIntensity={point.value * intensity * 0.3}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
      
      {/* Central Hub */}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial
          color={getColor()}
          emissive={getColor()}
          emissiveIntensity={intensity * 0.2}
          roughness={0.1}
          metalness={0.9}
          transmission={0.1}
        />
      </mesh>
    </group>
  );
};

export default function Visualizer() {
  const { sceneIntensity, setSceneIntensity } = useAppStore();
  const [isPlaying, setIsPlaying] = useState(true);
  const [colorScheme, setColorScheme] = useState('blue');
  const [cameraPreset, setCameraPreset] = useState('default');

  const colorSchemes = [
    { id: 'blue', name: 'Electric Blue', color: '#00bfff' },
    { id: 'purple', name: 'Neon Purple', color: '#9d4edd' },
    { id: 'cyan', name: 'Cyber Cyan', color: '#00ffff' }
  ];

  const cameraPresets = [
    { id: 'default', name: 'Default' },
    { id: 'top', name: 'Top View' },
    { id: 'side', name: 'Side View' },
    { id: 'close', name: 'Close Up' }
  ];

  return (
    <Layout>
      <div className="min-h-screen pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              3D Data Visualizer
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Interactive 3D visualization of AI model performance and data flows
            </p>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-[70vh]">
            {/* 3D Visualizer */}
            <motion.div
              className="xl:col-span-3 glass-panel rounded-lg overflow-hidden"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <VisualizerScene
                intensity={sceneIntensity}
                autoRotate={isPlaying}
                colorScheme={colorScheme}
              />
            </motion.div>

            {/* Control Panel */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Playback Controls */}
              <Card className="glass-panel">
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-electric-blue mb-4 flex items-center gap-2">
                    <Settings size={18} />
                    Controls
                  </h3>
                  
                  <div className="space-y-4">
                    <Button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-full command-button"
                    >
                      {isPlaying ? (
                        <>
                          <Pause size={16} className="mr-2" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play size={16} className="mr-2" />
                          Play
                        </>
                      )}
                    </Button>
                    
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <Zap size={14} />
                        Intensity
                      </label>
                      <Slider
                        value={[sceneIntensity]}
                        onValueChange={([value]) => setSceneIntensity(value)}
                        min={0.1}
                        max={3}
                        step={0.1}
                        className="w-full"
                      />
                      <span className="text-xs text-muted-foreground">
                        {sceneIntensity.toFixed(1)}x
                      </span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Color Schemes */}
              <Card className="glass-panel">
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-cyber-cyan mb-4 flex items-center gap-2">
                    <Palette size={18} />
                    Color Scheme
                  </h3>
                  
                  <div className="space-y-2">
                    {colorSchemes.map((scheme) => (
                      <Button
                        key={scheme.id}
                        onClick={() => setColorScheme(scheme.id)}
                        variant="ghost"
                        className={`w-full justify-start command-button ${
                          colorScheme === scheme.id ? 'bg-electric-blue/20 border-electric-blue/50' : ''
                        }`}
                      >
                        <div 
                          className="w-3 h-3 rounded-full mr-2"
                          style={{ backgroundColor: scheme.color }}
                        />
                        {scheme.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Camera Presets */}
              <Card className="glass-panel">
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-neon-purple mb-4 flex items-center gap-2">
                    <Camera size={18} />
                    Camera
                  </h3>
                  
                  <div className="space-y-2">
                    {cameraPresets.map((preset) => (
                      <Button
                        key={preset.id}
                        onClick={() => setCameraPreset(preset.id)}
                        variant="ghost"
                        className={`w-full justify-start command-button ${
                          cameraPreset === preset.id ? 'bg-neon-purple/20 border-neon-purple/50' : ''
                        }`}
                      >
                        {preset.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Export Options */}
              <Card className="glass-panel">
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-hud-green mb-4">Export</h3>
                  
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full command-button text-sm">
                      <Download size={14} className="mr-2" />
                      Screenshot
                    </Button>
                    <Button variant="outline" className="w-full command-button text-sm">
                      <RotateCw size={14} className="mr-2" />
                      360° View
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Stats Panel */}
          <motion.div
            className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {[
              { label: 'Data Points', value: '100', color: 'text-electric-blue' },
              { label: 'Render Time', value: '16ms', color: 'text-cyber-cyan' },
              { label: 'Memory Usage', value: '42MB', color: 'text-neon-purple' },
              { label: 'Frame Rate', value: '60fps', color: 'text-hud-green' }
            ].map((stat, index) => (
              <Card key={index} className="glass-panel p-4 text-center">
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}