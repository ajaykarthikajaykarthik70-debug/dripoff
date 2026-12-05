import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp, Monitor, Smartphone, Tablet } from 'lucide-react';

/**
 * Top Scroll Progress Indicator
 * Renders a minimal, luxury light-gray progress bar indicating user scroll position.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-white origin-left z-50 shadow-[0_0_8px_rgba(255,255,255,0.7)] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
}

/**
 * Reusable Scroll Reveal Wrapper
 * Triggers hardware-accelerated fade and slide when scrolled into viewport.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  direction = 'up',
  distance = 30,
}) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0 };
      case 'down':
        return { y: -distance, x: 0 };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  };

  const initial = {
    opacity: 0,
    ...getInitialPosition(),
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Floating Back-to-Top Button
 * Smoothly appears when user has scrolled down > 350px.
 */
export const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-22 right-6 z-40 w-11 h-11 bg-white text-black hover:bg-zinc-200 border border-zinc-300 shadow-2xl flex items-center justify-center cursor-pointer transition-colors"
    >
      <ArrowUp className="w-4 h-4" />
    </motion.button>
  );
};

export type DeviceMode = 'auto' | 'mobile' | 'tablet';

interface DeviceViewportSwitcherProps {
  currentMode: DeviceMode;
  onModeChange: (mode: DeviceMode) => void;
}

/**
 * Device Viewport Mode Switcher
 * Allows desktop users to easily preview the web in mobile phone size (9:16 / 390px)
 * or PC full widescreen size, with seamless adaptive styling.
 */
export const DeviceViewportSwitcher: React.FC<DeviceViewportSwitcherProps> = ({
  currentMode,
  onModeChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-22 left-6 z-40 hidden md:flex flex-col items-start gap-2">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          className="bg-zinc-950/95 border border-zinc-800 backdrop-blur-md p-2 shadow-2xl space-y-1 text-xs font-mono-num"
        >
          <div className="text-[10px] text-zinc-500 uppercase px-2 py-1 tracking-wider border-b border-zinc-900">
            VIEWPORT RATIO
          </div>

          <button
            onClick={() => onModeChange('auto')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 transition-colors cursor-pointer text-left ${
              currentMode === 'auto'
                ? 'bg-white text-black font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>PC Widescreen (Full)</span>
          </button>

          <button
            onClick={() => onModeChange('tablet')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 transition-colors cursor-pointer text-left ${
              currentMode === 'tablet'
                ? 'bg-white text-black font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet Ratio (768px)</span>
          </button>

          <button
            onClick={() => onModeChange('mobile')}
            className={`w-full flex items-center gap-2.5 px-3 py-1.5 transition-colors cursor-pointer text-left ${
              currentMode === 'mobile'
                ? 'bg-white text-black font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile Phone (9:19.5 / 390px)</span>
          </button>
        </motion.div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Toggle PC / Mobile Viewport preview mode"
        className="px-3 py-2 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-mono-num uppercase tracking-wider cursor-pointer transition-all hover:-translate-y-0.5"
      >
        {currentMode === 'auto' && <Monitor className="w-3.5 h-3.5" />}
        {currentMode === 'tablet' && <Tablet className="w-3.5 h-3.5" />}
        {currentMode === 'mobile' && <Smartphone className="w-3.5 h-3.5" />}
        <span>
          {currentMode === 'auto' ? 'PC SIZE' : currentMode === 'tablet' ? 'TABLET' : 'PHONE SIZE'}
        </span>
      </button>
    </div>
  );
};
