import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductImageSlider({ images = [], productName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const reduceMotion = useReducedMotion();
  const imageCount = images.length;
  const currentIndex = imageCount ? activeIndex % imageCount : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const showImage = (index) => {
    setActiveIndex((index + imageCount) % imageCount);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const swipeDistance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (imageCount < 2) return;
    if (Math.abs(swipeDistance) < 40) return;
    showImage(currentIndex + (swipeDistance < 0 ? 1 : -1));
  };

  return (
    <div
      className="product-image-wrap"
      role="group"
      aria-label={`${productName} product images`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="product-slider-stage">
        {imageCount > 0 && (
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              className="product-slider-image-frame"
              key={images[currentIndex]}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            >
              <img
                src={images[currentIndex]}
                alt={`${productName}, image ${currentIndex + 1} of ${imageCount}`}
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>
        )}
      </div>
      {imageCount > 1 && (
        <>
          <button
            className="product-slider-arrow is-previous"
            type="button"
            aria-label={`Previous ${productName} image`}
            onClick={() => showImage(currentIndex - 1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            className="product-slider-arrow is-next"
            type="button"
            aria-label={`Next ${productName} image`}
            onClick={() => showImage(currentIndex + 1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <div className="product-slider-dots" role="group" aria-label={`${productName} image selection`}>
            {images.map((image, index) => (
              <button
                className={index === currentIndex ? 'is-active' : ''}
                key={`${image}-${index}`}
                type="button"
                aria-label={`Show image ${index + 1} of ${imageCount} for ${productName}`}
                aria-pressed={index === currentIndex}
                onClick={() => showImage(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
