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
        const handleKeyDown = (e: KeyboardEvent) => {
          if(e.key === 'ArrowRight') {
            emblaApi.scrollNext();
          }
          else if(e.key === 'ArrowLeft') {
            emblaApi.scrollPrev();
          }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
          emblaApi.off('select', onSelect);
          window.removeEventListener('keydown', handleKeyDown);
        };
      }, [emblaApi, onSelect]);
    
    return {
        selectedIndex,
        emblaRef,
        emblaApi,
        
    }
}
