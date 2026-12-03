import ProductCard from './ProductCard.jsx';

export default function ProductCategory({
  category,
  index,
  products,
  expandedProductId,
  onToggleProduct,
}) {
  return (
    <section
      className="catalogue-category"
      id={`category-${category.id}`}
      aria-labelledby={`category-title-${category.id}`}
    >
      <div className="category-heading">
        <span className="category-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 id={`category-title-${category.id}`}>{category.title}</h3>
      </div>
      <div className="product-grid">
        {products.map((product, productIndex) => (
          <ProductCard
            key={product.id}
            product={product}
            expanded={expandedProductId === product.id}
            onToggle={() => onToggleProduct(product.id)}
            animationIndex={productIndex}
          />
        ))}
      </div>
    </section>
  );
}
