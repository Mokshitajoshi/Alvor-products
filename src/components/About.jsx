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
          About ALVOR
        </motion.p>
        <motion.h2 id="about-title" variants={reduceMotion ? undefined : revealItem}>
          Goodness That Belongs in Every Kitchen.
        </motion.h2>
        <motion.p className="body-copy" variants={reduceMotion ? undefined : revealItem}>
          ALVOR Products Pvt. Ltd. brings together a range of everyday kitchen essentials, including
          spices and masalas that are an integral part of Indian cooking. Our aim is to bring these
          familiar essentials closer to the kitchens and people who use them every day.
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
          src="/assets/about.jpg"
          alt="Whole spices and masala ingredients arranged on a wooden surface"
          loading="lazy"
          decoding="async"
        />
      </motion.div>
    </section>
  );
}
