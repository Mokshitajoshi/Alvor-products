import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { createWhatsAppLink } from '../config/contact.js';

const generalEnquiry =
  'Hello ALVOR! I visited your website and would like to know more about your products. Could you please assist me?';

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  });

  return (
    <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
      <motion.div className="contact-copy" {...reveal()}>
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title">
          Let&apos;s Bring Everyday
          <br />
          Goodness Closer.
        </h2>
        <p>
          Have questions about our products? We&apos;d be happy to hear from you. Connect with ALVOR
          and discover more about our range of kitchen essentials.
        </p>
      </motion.div>
      <motion.div className="contact-actions" {...reveal(reduceMotion ? 0 : 0.12)}>
        <a
          className="contact-whatsapp"
          href={createWhatsAppLink(generalEnquiry)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={21} strokeWidth={1.7} aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <div className="contact-direct-links">
          <a href="tel:+919450210505">
            <Phone size={16} aria-hidden="true" />
            <span>+91 94502 10505</span>
          </a>
          <a href="mailto:alvorproducts@gmail.com">
            <Mail size={16} aria-hidden="true" />
            <span>alvorproducts@gmail.com</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
