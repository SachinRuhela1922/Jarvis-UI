import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { HeroScene } from '../components/3d/HeroScene';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowRight, Play, Zap, Brain, Shield, Globe } from 'lucide-react';

export default function Index() {
  return (
    <Layout showHero>
      {/* Hero Section with 3D Background */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={
            <div className="absolute inset-0 bg-gradient-hero flex items-center justify-center">
              <div className="w-16 h-16 border-4 border-electric-blue border-t-transparent rounded-full animate-spin" />
            </div>
          }>
            <HeroScene />
          </Suspense>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-8"
          >
            {/* Main Heading */}
            <div className="space-y-4">
              <motion.h1 
                className="text-6xl md:text-8xl font-bold leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
              >
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  JARVIS
                </span>
                <br />
                <span className="text-foreground/90">AI ASSISTANT</span>
              </motion.h1>
              
              <motion.p 
                className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                Experience the future of AI interaction with advanced neural processing, 
                real-time 3D visualization, and enterprise-grade security.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Button size="lg" className="command-button bg-gradient-primary border-0 text-primary-foreground hover:scale-105 transition-transform px-8 py-4">
                <Play size={20} className="mr-2" />
                Launch Demo
                <ArrowRight size={20} className="ml-2" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="command-button px-8 py-4"
              >
                Explore Features
              </Button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 scroll-indicator"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <div className="text-sm text-muted-foreground">Scroll to explore</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features Preview Section */}
      <motion.div 
        className="relative py-20 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Powered by Advanced AI
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Revolutionary technology stack delivering unparalleled performance and intelligence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Brain,
                title: 'Neural Processing',
                description: 'Advanced deep learning models with real-time inference capabilities',
                color: 'text-electric-blue',
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Sub-second response times with optimized inference engine',
                color: 'text-cyber-cyan',
              },
              {
                icon: Shield,
                title: 'Enterprise Secure',
                description: 'Military-grade encryption and privacy protection',
                color: 'text-neon-purple',
              },
              {
                icon: Globe,
                title: 'Global Scale',
                description: 'Distributed architecture for worldwide deployment',
                color: 'text-hud-green',
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="glass-panel h-full p-6 text-center group border border-electric-blue/20 hover:border-electric-blue/40 transition-all duration-300">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-electric-blue/20 to-transparent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon size={28} className={feature.color} />
                    </div>
                    <h3 className="text-lg font-semibold mb-3 text-foreground group-hover:text-electric-blue transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Status Bar */}
      <motion.div 
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
      >
        <div className="hud-panel px-6 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-hud-green rounded-full animate-pulse" />
            <span className="text-sm text-hud-green font-medium">SYSTEM ONLINE</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="text-sm text-muted-foreground">
            Ready for commands
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}
