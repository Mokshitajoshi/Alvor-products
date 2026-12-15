import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ProductImageSlider({ images = [], productName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);
  const imageButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const restoreImageFocusRef = useRef(true);
  const reduceMotion = useReducedMotion();
  const imageCount = images.length;
  const currentIndex = imageCount ? activeIndex % imageCount : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    closeButtonRef.current?.focus();

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
    };
    const closeOnScroll = () => {
      restoreImageFocusRef.current = false;
      setLightboxOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('scroll', closeOnScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('scroll', closeOnScroll);
      if (restoreImageFocusRef.current) imageButtonRef.current?.focus();
      restoreImageFocusRef.current = true;
    };
  }, [lightboxOpen]);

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
              <button
                ref={imageButtonRef}
                className="product-image-open"
                type="button"
                aria-label={`View ${productName} image ${currentIndex + 1} full size`}
                aria-haspopup="dialog"
                onClick={() => {
                  restoreImageFocusRef.current = true;
                  setLightboxOpen(true);
                }}
              >
                <img
                  src={images[currentIndex]}
                  alt={`${productName}, image ${currentIndex + 1} of ${imageCount}`}
                  loading="lazy"
                  decoding="async"
                />
              </button>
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
      {lightboxOpen && (
        <div
          className="product-lightbox"
          role="dialog"
          aria-label={`${productName} image preview`}
        >
          <button
            ref={closeButtonRef}
            className="product-lightbox-close"
            type="button"
            aria-label="Close image preview"
            onClick={() => setLightboxOpen(false)}
          >
            <X size={24} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <img
            className="product-lightbox-image"
            src={images[currentIndex]}
            alt={`${productName}, image ${currentIndex + 1} of ${imageCount}`}
          />
        </div>
      )}
    </div>
  );
}
