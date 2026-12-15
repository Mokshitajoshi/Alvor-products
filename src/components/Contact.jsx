import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { createWhatsAppLink } from '../config/contact.js';

const productEnquiry =
  'Hello ALVOR, I would like to know more about your products, pricing and availability.';
const businessEnquiry =
  'Hello ALVOR, I am interested in retail or distribution opportunities with your brand. Please share more details.';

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
        <h2 id="contact-title">Good Food Begins with a Conversation.</h2>
        <p>
          Whether you&apos;re exploring our products for your home, retail store or distribution
          business, we&apos;d love to hear from you.
        </p>
      </motion.div>
      <motion.div className="contact-actions" {...reveal(reduceMotion ? 0 : 0.12)}>
        <div className="contact-enquiries">
          <a
            className="contact-enquiry contact-product-enquiry"
            href={createWhatsAppLink(productEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Product Enquiries</span>
            <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
          <a
            className="contact-enquiry contact-business-enquiry"
            href={createWhatsAppLink(businessEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Business Enquiries</span>
            <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-direct-links">
          <a href="tel:+919450210505">
            <Phone size={16} aria-hidden="true" />
            <span>Phone: +91 94502 10505</span>
          </a>
          <a href="mailto:alvorproducts@gmail.com">
            <Mail size={16} aria-hidden="true" />
            <span>Email: alvorproducts@gmail.com</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
