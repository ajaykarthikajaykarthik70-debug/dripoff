import React, { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ImageZoomLightboxProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export const ImageZoomLightbox: React.FC<ImageZoomLightboxProps> = ({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
  productName,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setIsZoomed(false);
  }, [initialIndex, isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images.length]);

  if (!isOpen || images.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsZoomed(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsZoomed(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !isZoomed) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between text-xs font-mono-num text-zinc-400 border-b border-zinc-900 pb-4 z-10">
        <div className="flex items-center gap-3">
          <span className="text-white font-bold uppercase tracking-wider">{productName}</span>
          <span className="text-zinc-600">/</span>
          <span>PERSPECTIVE 0{currentIndex + 1} OF 0{images.length}</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Zoom Toggle Button */}
          <button
            onClick={toggleZoom}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors cursor-pointer"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            <span className="hidden sm:inline">{isZoomed ? 'RESET VIEW' : '2.5X ZOOM'}</span>
          </button>

          <button
            onClick={onClose}
            aria-label="Close zoom modal"
            className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Zoom Stage */}
      <div
        ref={containerRef}
        onClick={toggleZoom}
        onMouseMove={handleMouseMove}
        className={`relative flex-1 flex items-center justify-center overflow-hidden my-4 cursor-${
          isZoomed ? 'zoom-out' : 'zoom-in'
        }`}
      >
        <img
          src={images[currentIndex]}
          alt={`${productName} view ${currentIndex + 1}`}
          className={`max-h-[75vh] w-auto max-w-full object-contain transition-transform duration-150 ${
            isZoomed ? 'scale-[2.5]' : 'scale-100'
          }`}
          style={
            isZoomed
              ? {
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                }
              : undefined
          }
        />

        {/* Direction Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous perspective"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-black text-white border border-zinc-800 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next perspective"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-black text-white border border-zinc-800 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="flex items-center justify-center gap-3 pt-4 border-t border-zinc-900 z-10 overflow-x-auto">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentIndex(i);
              setIsZoomed(false);
            }}
            className={`w-14 h-18 bg-zinc-900 border transition-all cursor-pointer overflow-hidden shrink-0 ${
              currentIndex === i ? 'border-white ring-1 ring-white' : 'border-zinc-800 opacity-50 hover:opacity-100'
            }`}
          >
            <img src={img} alt="thumb" className="w-full h-full object-cover transition-opacity" />
          </button>
        ))}
      </div>
    </div>
  );
};
