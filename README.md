# 🤖 JARVIS AI - Advanced AI Assistant Platform

A cutting-edge, cinematic AI product website built with React, Three.js, and modern web technologies. Features interactive 3D visualizations, smooth animations, and a sophisticated dark theme interface inspired by Tony Stark's JARVIS system.

![JARVIS AI Preview](https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop)

## ✨ Features

- 🎨 **Cinematic Dark Theme** - Beautiful Jarvis-style interface with electric blue accents
- 🌐 **Interactive 3D Scenes** - Real-time 3D visualizations using React Three Fiber
- 🎬 **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- ⚡ **High Performance** - Optimized rendering with performance monitoring
- 🎛️ **Command Panel** - Sticky control interface for quick settings
- 🗣️ **Voice Interface** - Mock voice interaction capabilities
- 📊 **Data Visualizer** - 3D data visualization with interactive controls
- 🔒 **Enterprise Ready** - Built with scalability and security in mind

## 🛠️ Tech Stack

### Core
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling with custom design system

### 3D & Animation  
- **React Three Fiber** for 3D scenes
- **@react-three/drei** for 3D helpers
- **@react-three/postprocessing** for visual effects
- **Framer Motion** for UI animations
- **GSAP** for advanced scroll animations

### State & Utils
- **Zustand** for lightweight state management
- **@use-gesture/react** for gesture handling
- **Lucide React** for consistent icons

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Modern browser with WebGL support

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd jarvis-ai-platform

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

### Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Import the project in Vercel dashboard
3. Vercel will automatically detect Vite and deploy

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your repository in Netlify dashboard

### Other Platforms

The built files in `dist/` can be deployed to any static hosting service:
- GitHub Pages
- AWS S3
- Firebase Hosting
- Cloudflare Pages

## 🎯 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── 3d/             # Three.js 3D components
│   ├── ui/             # Base UI components (shadcn)
│   ├── CommandPanel.tsx
│   ├── Layout.tsx
│   └── Navbar.tsx
├── pages/              # Route components
│   ├── Index.tsx       # Hero page with 3D scene
│   ├── Demo.tsx        # Interactive AI demo
│   ├── Features.tsx    # Feature showcase
│   └── Visualizer.tsx  # 3D data visualizer
├── store/              # State management
│   └── useAppStore.ts  # Zustand store
├── lib/                # Utility functions
└── index.css          # Global styles & design system
```

## 🎨 Design System

The project uses a comprehensive design system defined in `src/index.css`:

### Colors
- **Electric Blue** (`--electric-blue`): Primary brand color
- **Cyber Cyan** (`--cyber-cyan`): Accent color  
- **Neon Purple** (`--neon-purple`): Secondary accent
- **Deep Void** (`--deep-void`): Dark backgrounds
- **HUD Green** (`--hud-green`): Status indicators

### Components
- **Glass Panels** (`.glass-panel`): Glassmorphism effect
- **Command Buttons** (`.command-button`): Interactive elements
- **HUD Panels** (`.hud-panel`): Interface elements
- **Cyber Grid** (`.cyber-grid`): Background pattern

## 🔧 Customization

### Adding New 3D Models

1. Place GLTF/GLB files in `public/models/`
2. Use `useGLTF` from `@react-three/drei`:

```tsx
import { useGLTF } from '@react-three/drei';

function MyModel() {
  const { scene } = useGLTF('/models/my-model.glb');
  return <primitive object={scene} />;
}
```

### Modifying Colors

Update the CSS variables in `src/index.css`:

```css
:root {
  --electric-blue: 195 100% 50%;  /* HSL format */
  --cyber-cyan: 180 100% 50%;
  /* ... other colors */
}
```

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/Navbar.tsx`

## 📊 Performance

- **Lazy Loading**: 3D scenes and heavy components
- **Code Splitting**: Route-based chunking
- **Optimized Assets**: Compressed textures and models
- **Performance Monitoring**: Built-in FPS and memory tracking

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checker
```

### Browser Support

- Chrome 88+
- Firefox 78+
- Safari 14+
- Edge 88+

WebGL 2.0 support required for 3D features.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Tony Stark's JARVIS interface
- Built with [Lovable](https://lovable.dev) - AI-powered web development
- 3D models and textures from [Poly Haven](https://polyhaven.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**Made with ❤️ and AI assistance**

For questions or support, please open an issue in the repository.