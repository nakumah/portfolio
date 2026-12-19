/**
 * Case study: Live Wallpaper Engine.
 *
 * @module content/projects/live-wallpaper
 */
import type { Project } from '@/types';

/**
 * Live Wallpaper Engine.
 *
 * @remarks
 * TODO: the summary and stack are placeholders. Fill in `caseStudy`
 * (overview, problem, built, outcome), add `links` and screenshots.
 * Empty sections show a reminder box in development and are hidden in production.
 *
 * @category Projects
 */
export const liveWallpaper: Project = {
  slug: 'live-wallpaper',
  title: 'Live Wallpaper Engine',
  summary: 'Animated, interactive desktop backgrounds that run with a low CPU footprint.',
  category: 'Desktop',
  period: 'Personal project',
  role: 'Solo developer',
  stack: ['Python', 'OpenGL'],
  motif: 'waves',
  featured: true,
  links: [
    {
      href: 'https://github.com/nakumah/live-wallpaper-engine',
      label: 'Github',
    },
    {
      href: 'https://activewallpaper-docs.readthedocs.io/',
      label: 'ReadTheDocs',
    },
  ],
  caseStudy: {
    heroImage: {
      alt: 'Screenshot of live wallpaper',
      src: '/images/projects/live-wallpaper/1.png',
      caption: 'Engine reacts to key strokes',
    },
    gallery: [
      {
        alt: 'Visual nodes appearing on keyboard input',
        src: '/images/projects/live-wallpaper/1.png',
        caption: 'Visual nodes appearing on keyboard input',
      },
      {
        alt: 'Landscape responding to audio visualization',
        src: '/images/projects/live-wallpaper/2.png',
        caption: 'Landscape responding to audio visualization',
      },
    ],

    overview: [
      'Ultimately, this was done for fun with the goal of learning more opengl and graphics implementations',
      'ActiveWallpaper is an interactive OpenGL-based wallpaper engine for Windows that responds to keyboard input and ambient sound in real-time.',
      "It's a comprehensive learning project designed to explore modern graphics programming, event-driven architecture, and multi-threaded applications with professional-grade documentation.",
    ],

    problem: [
      "Traditional desktop wallpapers are static and don't respond to user interactions. Most developers struggle to find practical projects that combine graphics programming, event-driven architecture, and multi-threading in a real-world context.",
      "There's a gap between graphics programming tutorials and production-ready applications. Learning OpenGL, managing background threads, and coordinating multiple data sources (keyboard, audio) are typically taught separately.",
      'Professional documentation standards and CI/CD practices are often overlooked in learning projects, leaving developers unprepared for industry standards.',
    ],

    built: [
      'Keyboard Visualization - Real-time visual effects triggered by key presses with per-key styling',
      'Audio Visualization - Responds to ambient sound from microphone (60+ times per second) with dynamic effects',
      '3D Landscape - Hardware-accelerated OpenGL rendering with animated terrain and smooth camera controls',
      'Interactive Nodes - Visual markers that appear, animate, and fade based on user input with aging system',
      'MVC Architecture - Separated concerns across Models (data), Views (UI/rendering), and Controllers (logic)',
      'Multi-Threading - Keyboard and audio monitoring in separate threads without blocking the UI',
      'Signal/Slot System - Thread-safe communication between components using Qt signals',
      '60 FPS Rendering - Smooth animations with hardware acceleration and optimized frame pacing',
      'Comprehensive Documentation - 16 RST files, 700+ lines of Google-style docstrings, Sphinx-generated API docs',
      'GitHub Actions CI/CD - Automatic documentation building and deployment to GitHub Pages',
      'Professional Docstrings - Type hints, usage examples, and cross-references throughout',
      'Error Handling - Graceful degradation for platform-specific issues (audio devices, GPU drivers)',
    ],

    outcome: [
      'Successfully created a production-quality desktop application handling 3+ concurrent data streams with responsive UI maintaining 60 FPS despite I/O operations.',
      'Built comprehensive documentation: 40+ HTML pages, 50+ FAQ answers, user guides, developer guides, and auto-generated API reference. Set up GitHub Actions pipeline for automatic deployment.',
      'Demonstrated mastery of modern graphics programming (OpenGL 3.3+), Qt framework architecture, multi-threading patterns, and professional documentation standards.',
      'Key learnings: Thread synchronization through Qt signals is superior to manual locks; lazy initialization improves error handling; documentation-first approach catches issues early; CI/CD pipelines are essential for consistency.',
      'Next steps: Implement Windows native wallpaper integration using Win32 APIs; add plugin system for custom effects; expand to cross-platform support (Linux, macOS); create video export functionality.',
    ],
  },
};
