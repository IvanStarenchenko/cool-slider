import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

export function useCarousel() {
     const [selectedIndex, setSelectedIndex] = useState(0);
    
      const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: 'center',
      });
    
      const onSelect = useCallback(() => {
        if (!emblaApi) return;
        
        setSelectedIndex(emblaApi.selectedScrollSnap());
      }, [emblaApi]);
    
      useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        const handleKeyDown = (e: KeyboardEvent | WheelEvent) => {
          if(e instanceof KeyboardEvent && e.key === 'ArrowRight') {
            emblaApi.scrollNext();
          }
          else if(e instanceof KeyboardEvent && e.key === 'ArrowLeft') {
            emblaApi.scrollPrev();
          }
          else if(e instanceof WheelEvent && e.deltaY > 0) {
            emblaApi.scrollNext();
          }
          else if(e instanceof WheelEvent && e.deltaY < 0) {
            emblaApi.scrollPrev();
          }
        };
        window.addEventListener('keydown', handleKeyDown as EventListener);
        window.addEventListener('wheel', handleKeyDown as EventListener);
        return () => {
          emblaApi.off('select', onSelect);
          window.removeEventListener('keydown', handleKeyDown as EventListener);
          window.removeEventListener('wheel', handleKeyDown as EventListener);
        };
      }, [emblaApi, onSelect]);
    
    return {
        selectedIndex,
        emblaRef,
        emblaApi,
        
    }
}
