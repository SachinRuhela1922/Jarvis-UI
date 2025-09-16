import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Mic, MicOff, Send, Bot, User, Play, Square } from 'lucide-react';

type MessageType = 'user' | 'assistant';

interface Message {
  type: MessageType;
  content: string;
  timestamp: Date;
}

export default function Demo() {
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'assistant',
      content: 'Hello! I\'m JARVIS AI. How can I assist you today?',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'I understand your request. Let me analyze that for you.',
        'Processing your query using advanced neural networks...',
        'Based on my analysis, here are the optimal solutions.',
        'I\'ve completed the task. Would you like me to elaborate?',
      ];
      
      const aiMessage: Message = {
        type: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, aiMessage]);
    }, 1500);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In a real app, this would start/stop speech recognition
  };

  return (
    <Layout>
      <div className="min-h-screen pt-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Interactive Demo
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the power of JARVIS AI through voice and text interactions
            </p>
          </motion.div>

          {/* Demo Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat Interface */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="glass-panel h-96 flex flex-col">
                <div className="p-4 border-b border-electric-blue/30">
                  <h3 className="text-lg font-semibold text-electric-blue">Chat Interface</h3>
                </div>
                
                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : ''}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {message.type === 'assistant' && (
                        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center pulse-glow">
                          <Bot size={16} className="text-primary-foreground" />
                        </div>
                      )}
                      
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.type === 'user' 
                          ? 'bg-electric-blue text-primary-foreground ml-auto'
                          : 'glass-panel border border-electric-blue/30'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        <span className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      
                      {message.type === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                          <User size={16} />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-electric-blue/30">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your message..."
                      className="flex-1 px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-electric-blue/50"
                    />
                    <Button
                      onClick={toggleRecording}
                      variant="outline"
                      size="sm"
                      className={`command-button h-10 w-10 p-0 ${
                        isRecording ? 'bg-red-500/20 border-red-500/50' : ''
                      }`}
                    >
                      {isRecording ? <Square size={16} /> : <Mic size={16} />}
                    </Button>
                    <Button
                      onClick={handleSendMessage}
                      className="command-button h-10 w-10 p-0"
                      disabled={!inputValue.trim()}
                    >
                      <Send size={16} />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Controls & Analytics */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Voice Controls */}
              <Card className="glass-panel">
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-cyber-cyan mb-4">Voice Controls</h3>
                  <div className="space-y-3">
                    <Button
                      onClick={toggleRecording}
                      className={`w-full command-button ${
                        isRecording ? 'bg-red-500/20 border-red-500/50' : ''
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <Square size={16} className="mr-2" />
                          Stop Recording
                        </>
                      ) : (
                        <>
                          <Mic size={16} className="mr-2" />
                          Start Recording
                        </>
                      )}
                    </Button>
                    
                    {isRecording && (
                      <motion.div
                        className="h-2 bg-muted rounded-full overflow-hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <motion.div
                          className="h-full bg-gradient-to-r from-red-500 to-red-300"
                          animate={{ width: ['0%', '100%', '0%'] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>
                    )}
                  </div>
                </div>
              </Card>

              {/* Analytics */}
              <Card className="glass-panel">
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-neon-purple mb-4">Session Analytics</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Messages</span>
                      <span className="text-foreground">{messages.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Response Time</span>
                      <span className="text-hud-green">1.2s avg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="text-electric-blue">94.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <span className="text-hud-green flex items-center gap-1">
                        <div className="w-2 h-2 bg-hud-green rounded-full animate-pulse" />
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}