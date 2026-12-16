import { useEffect, useState } from 'react';
import { productCategories, products } from '../data/products.js';
import ProductCategory from './ProductCategory.jsx';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState(productCategories[0].id);
  const [expandedProductId, setExpandedProductId] = useState(null);

  useEffect(() => {
    const categorySections = productCategories
      .map(({ id }) => document.getElementById(`category-${id}`))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const currentCategory = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];

        if (currentCategory) {
          setActiveCategory(currentCategory.id.replace('category-', ''));
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    );

    categorySections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeExpandedProduct = () => {
      setExpandedProductId((currentProductId) => (
        currentProductId === null ? currentProductId : null
      ));
    };

    window.addEventListener('scroll', closeExpandedProduct, { passive: true });
    return () => window.removeEventListener('scroll', closeExpandedProduct);
  }, []);

  const toggleProduct = (productId) => {
    setExpandedProductId((currentProductId) => (
      currentProductId === productId ? null : productId
    ));
  };

  return (
    <section className="products" id="products" aria-labelledby="products-title">
      <div className="products-inner section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our Product Range</p>
            <h2 id="products-title">Essentials for Every Home.</h2>
          </div>
          <p className="section-intro">
            Explore our range of kitchen staples and household care products, thoughtfully brought
            together for modern Indian homes.
          </p>
        </div>

        <nav className="category-nav" aria-label="Product categories">
          {productCategories.map((category, index) => (
            <a
              className={activeCategory === category.id ? 'is-active' : ''}
              href={`#category-${category.id}`}
              key={category.id}
              aria-current={activeCategory === category.id ? 'location' : undefined}
            >
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {category.title}
            </a>
          ))}
        </nav>

        <div className="catalogue-groups">
          {productCategories.map((category, index) => (
            <ProductCategory
              key={category.id}
              category={category}
              index={index}
              products={products.filter((product) => product.categoryId === category.id)}
              expandedProductId={expandedProductId}
              onToggleProduct={toggleProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
