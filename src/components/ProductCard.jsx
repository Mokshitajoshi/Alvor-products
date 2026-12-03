import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { createWhatsAppLink } from '../config/contact.js';
import ProductImageSlider from './ProductImageSlider.jsx';

export default function ProductCard({
  product,
  expanded,
  onToggle,
  animationIndex,
}) {
  const reduceMotion = useReducedMotion();
  const detailsId = `product-details-${product.id}`;
  const packSizes = product.packSizes ?? [];
  const enquiryMessage = `Hello ALVOR! I'm interested in your ${product.name}. Could you please share the details?`;

  return (
    <motion.article
      className="product-card"
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : (animationIndex % 4) * 0.055,
        ease: 'easeOut',
        layout: { duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' },
      }}
    >
      <ProductImageSlider images={product.images} productName={product.name} />
      <div className="product-info">
        <h4>{product.name}</h4>
        <button
          className="product-details-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={onToggle}
        >
          {expanded ? 'Hide Details' : 'View Details'}
          <ArrowDown
            size={15}
            aria-hidden="true"
            className={expanded ? 'is-rotated' : ''}
          />
        </button>
      </div>
      <div id={detailsId} aria-hidden={!expanded}>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="product-details"
              key={detailsId}
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
            >
              {product.description && <p>{product.description}</p>}
              {packSizes.length > 0 && (
                <p className="product-packaging">
                  <strong>Available packs:</strong> {packSizes.join(', ')}
                </p>
              )}
              {product.packaging && (
                <p className="product-packaging">Packaging: {product.packaging}</p>
              )}
              <a
                className="product-whatsapp"
                href={createWhatsAppLink(enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
