import ProductCard from './ProductCard';

function ProductGrid({ products, loading, onAddToCart, isInCart }) {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="glass-card rounded-[2rem] p-6">
            <div className="skeleton h-14 w-14 rounded-2xl" />
            <div className="skeleton mt-5 h-6 w-2/3" />
            <div className="skeleton mt-4 h-20 w-full" />
            <div className="skeleton mt-4 h-5 w-28" />
            <div className="mt-5 space-y-3">
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-5/6" />
              <div className="skeleton h-4 w-4/6" />
            </div>
            <div className="skeleton mt-6 h-12 w-full rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          isAdded={isInCart(product.id)}
          delay={index * 80}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
