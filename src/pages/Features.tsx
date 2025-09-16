import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { Card } from '../components/ui/card';
import { 
  Brain, 
  Zap, 
  Shield, 
  Globe, 
  Layers3, 
  Cpu, 
  Eye, 
  MessageSquare,
  BarChart3,
  Lock
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Advanced Neural Processing',
    description: 'State-of-the-art AI models with deep learning capabilities for complex reasoning and analysis.',
    color: 'text-electric-blue',
    gradient: 'from-electric-blue/20 to-transparent'
  },
  {
    icon: Zap,
    title: 'Lightning Fast Response',
    description: 'Optimized inference engine delivering sub-second response times for real-time interactions.',
    color: 'text-cyber-cyan',
    gradient: 'from-cyber-cyan/20 to-transparent'
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Military-grade encryption and privacy protection for your sensitive data and conversations.',
    color: 'text-neon-purple',
    gradient: 'from-neon-purple/20 to-transparent'
  },
  {
    icon: Globe,
    title: 'Multi-Modal Interface',
    description: 'Seamlessly switch between voice, text, and visual inputs for versatile communication.',
    color: 'text-hud-green',
    gradient: 'from-hud-green/20 to-transparent'
  },
  {
    icon: Layers3,
    title: '3D Visualization',
    description: 'Interactive 3D environments for data exploration and immersive AI interactions.',
    color: 'text-electric-blue',
    gradient: 'from-electric-blue/20 to-transparent'
  },
  {
    icon: Cpu,
    title: 'Edge Computing',
    description: 'Distributed processing capabilities for low-latency AI operations across edge devices.',
    color: 'text-cyber-cyan',
    gradient: 'from-cyber-cyan/20 to-transparent'
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    description: 'Advanced image and video analysis with real-time object detection and recognition.',
    color: 'text-neon-purple',
    gradient: 'from-neon-purple/20 to-transparent'
  },
  {
    icon: MessageSquare,
    title: 'Natural Language',
    description: 'Sophisticated language understanding with context-aware conversation capabilities.',
    color: 'text-hud-green',
    gradient: 'from-hud-green/20 to-transparent'
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description: 'Live performance monitoring and insights with predictive analytics dashboard.',
    color: 'text-electric-blue',
    gradient: 'from-electric-blue/20 to-transparent'
  },
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <Layout>
      <div className="min-h-screen pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Cutting-Edge Features
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experience the future of AI interaction with our advanced suite of features designed 
              for maximum efficiency and unparalleled performance.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                >
                  <Card className="glass-panel h-full p-6 border border-electric-blue/20 hover:border-electric-blue/40 transition-all duration-300 group">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={24} className={feature.color} />
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-electric-blue transition-colors duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none" />
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom CTA Section */}
          <motion.div
            className="text-center mt-20 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="hud-panel p-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Lock size={20} className="text-electric-blue" />
                <h2 className="text-2xl font-bold text-electric-blue">Enterprise Ready</h2>
              </div>
              
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Built with enterprise-grade security and scalability. Deploy on-premises or in the cloud 
                with full data sovereignty and compliance features.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <span className="hud-panel px-3 py-1 text-hud-green border border-hud-green/30">
                  SOC 2 Compliant
                </span>
                <span className="hud-panel px-3 py-1 text-electric-blue border border-electric-blue/30">
                  GDPR Ready
                </span>
                <span className="hud-panel px-3 py-1 text-neon-purple border border-neon-purple/30">
                  99.9% Uptime
                </span>
                <span className="hud-panel px-3 py-1 text-cyber-cyan border border-cyber-cyan/30">
                  24/7 Support
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}