import { motion, useReducedMotion } from 'framer-motion';

const revealContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="about section-wrap" id="about" aria-labelledby="about-title">
      <motion.div
        className="about-copy"
        variants={reduceMotion ? undefined : revealContainer}
        initial={reduceMotion ? false : 'hidden'}
        whileInView={reduceMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.35 }}
      >
        <motion.p className="eyebrow" variants={reduceMotion ? undefined : revealItem}>
          ABOUT ALVOR
        </motion.p>
        <motion.h2 id="about-title" variants={reduceMotion ? undefined : revealItem}>
          Inspired by the Way We Live.
        </motion.h2>
        <motion.p className="body-copy" variants={reduceMotion ? undefined : revealItem}>
          ALVOR Products Pvt. Ltd. brings together products that are an integral part of Indian
          households. From traditional spices and pantry staples to household care, our focus is on
          making quality products more accessible to homes and businesses alike.
        </motion.p>
      </motion.div>
      <motion.div
        className="about-visual"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <img
          className="about-photo"
          src="/assets/about.png"
          alt="Traditional spices alongside folded household linens and a wooden scoop"
          loading="lazy"
          decoding="async"
        />
      </motion.div>
    </section>
  );
}
