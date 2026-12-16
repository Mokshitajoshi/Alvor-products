import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

const mobileVideoQuery = '(max-width: 760px)';
const desktopVideo = '/assets/alvor%20hero.mp4';
const mobileVideo = '/assets/alvor%20hero%20mobile.mp4';

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() => (
    window.matchMedia(mobileVideoQuery).matches
  ));

  useEffect(() => {
    const mediaQuery = window.matchMedia(mobileVideoQuery);
    const updateVideo = (event) => setIsMobile(event.matches);

    mediaQuery.addEventListener('change', updateVideo);
    return () => mediaQuery.removeEventListener('change', updateVideo);
  }, []);

  const enter = (y, delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.2, 0.7, 0.2, 1] },
  });

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <video
        key={isMobile ? 'mobile-hero' : 'desktop-hero'}
        className="hero-video"
        src={isMobile ? mobileVideo : desktopVideo}
        poster="/assets/about.jpg"
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload={reduceMotion ? 'none' : 'auto'}
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-copy">
        <motion.p className="eyebrow hero-eyebrow" {...enter(12, 0.08)}>
          Everyday Goodness.
        </motion.p>
        <h1 id="hero-title">
          <motion.span className="hero-headline-line" {...enter(22, 0.18)}>
            Rooted in<br className="hero-mobile-break" /> Tradition,
          </motion.span>
          <motion.span className="hero-headline-line hero-headline-accent" {...enter(22, 0.34)}>
          Made for Today.
          </motion.span>
        </h1>
        <motion.p className="hero-description" {...enter(12, 0.52)}>
          Bringing together the richness of Indian kitchens and the essentials of everyday living.
        </motion.p>
        <motion.div className="hero-actions" {...enter(10, 0.7)}>
          <a className="button button-gold" href="#products">
            Explore Our Products <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-outline-light" href="#contact">
            Get in Touch
          </a>
        </motion.div>
      </div>
      <a href="#about" className="hero-scroll" aria-label="Scroll down to discover more">
        <span>Scroll to discover</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}


