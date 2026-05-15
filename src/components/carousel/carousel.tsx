'use client';

import { useCarousel } from "@/hooks/useCarousel";
import { Slide } from "@/types/slides";
import clsx from 'clsx';
import { projects } from "@/data/slides";

type EmblaCarouselProps = {
  selectedData: typeof projects[0];
};

export function EmblaCarousel({ selectedData }: EmblaCarouselProps) {
  const { selectedIndex, emblaRef } = useCarousel();
  return (
    <div className="overflow-hidden py-10 relative">
      <div ref={emblaRef}>
        <div className="flex items-center">
          {selectedData.slides.map((slide: Slide, index) => {
            const isActive = index === selectedIndex;
            
            const primaryColor = slide.initialColor;
            const secondaryColor = slide.secondaryColor || '#000000';

            return (
              <div
                key={slide.id}
                className="relative flex-[0_0_33.333%] px-4"
              >
                <div
                  className={clsx(
                    'rounded-3xl transition-all duration-500 relative overflow-hidden',
                    'flex items-center justify-center',
                    {
                      'scale-105 z-10 -translate-y-6 opacity-100': isActive,
                      'scale-75 translate-y-9 opacity-40': !isActive,
                    },
                  )}
                  style={{ 
                    height: '80vh',
                    background: isActive 
                      ? `linear-gradient(180deg, ${secondaryColor}00 40%, ${primaryColor}66 100%)` 
                      : 'transparent',
                  }}
                >
                  {slide.imageUrl && (
                    <>
                      <img
                        src={slide.imageUrl.src}
                        alt={slide.title}
                        className="w-full h-full object-contain z-20 relative transition-transform duration-500"
                      />
                      <div 
                        className="absolute inset-0 z-10 transition-opacity duration-500"
                        style={{
                          background: `linear-gradient(to top, ${primaryColor}CC 0%, ${primaryColor}4D 25%, transparent 40%)`,
                          opacity: isActive ? 1 : 0,
                        }}
                      />
                      <div 
                        className="absolute inset-0 z-0 transition-opacity duration-500"
                        style={{
                          background: `radial-gradient(circle at bottom, ${secondaryColor}33 0%, transparent 70%)`,
                          opacity: isActive ? 1 : 0,
                        }}
                      />
                    </>
                  )}
                  {!slide.imageUrl && (
                    <span className="text-white z-20">{slide.title}</span>
                  )}
                </div>
                <p className={clsx('text-white z-20 mt-2 leading-8 tracking-wide w-[85%] text-center border-t border-opacity-30 pt-4 pb-2 transition-all duration-500 absolute left-[7.5%] font-light text-lg', {
                      'opacity-100 visible bottom-28 drop-shadow-lg': isActive,
                      'opacity-0 invisible bottom-12': !isActive,
                    },)} style={{
                      borderColor: primaryColor,
                      textShadow: isActive ? `0 4px 12px rgba(0,0,0,0.3)` : 'none',
                    }}>{slide.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div 
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none z-30 transition-all duration-700"
        style={{
          background: `linear-gradient(to top, ${selectedData.slides[selectedIndex].initialColor}BF 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}