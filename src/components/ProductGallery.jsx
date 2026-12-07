import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function ProductGallery({ images, colorName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Reset to first image when colorway changes
  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const delta = touchStartX.current - touchEndX.current;
    if (delta > 45) goNext();
    if (delta < -45) goPrev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-3.5 sm:gap-4">
      {/* Thumbnail Strip */}
      <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto no-scrollbar lg:w-20 shrink-0 pb-1 lg:pb-0">
        {images.map((src, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${colorName} image ${idx + 1}`}
              className={`relative w-16 h-20 sm:w-20 sm:h-24 shrink-0 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                isActive
                  ? 'border-[#111111] ring-1 ring-[#111111]'
                  : 'border-[#E5E2DC] opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt={`${colorName} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 group">
        <div
          className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#EFECE6] border border-[#E5E2DC] select-none touch-pan-y"
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={images[activeIndex]}
            alt={`Heavyweight Studio Hoodie in ${colorName} - view ${activeIndex + 1}`}
            style={{
              transformOrigin: zoomOrigin,
              transform: isZoomed ? 'scale(1.75)' : 'scale(1)',
            }}
            className="w-full h-full object-cover transition-transform duration-200 ease-out"
            draggable={false}
          />

          {/* Zoom Hint Badge (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-[11px] font-medium text-[#111111] pointer-events-none opacity-80 group-hover:opacity-0 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>Hover to zoom</span>
          </div>

          {/* Mobile / Quick Arrow Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm border border-[#E5E2DC] flex items-center justify-center text-[#111111] shadow-sm opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm border border-[#E5E2DC] flex items-center justify-center text-[#111111] shadow-sm opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-white"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Mobile Dot Indicators */}
          <div className="flex lg:hidden items-center gap-1.5 absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
