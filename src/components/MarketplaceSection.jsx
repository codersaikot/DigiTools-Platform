import { useEffect, useState } from 'react';
import productsData from '../data/products.json';
import SectionHeading from './SectionHeading';
import ProductGrid from './ProductGrid';
import CartPanel from './CartPanel';

function MarketplaceSection({
  cartItems,
  totalPrice,
  onAddToCart,
  onRemoveFromCart,
  onCheckout,
  isInCart,
}) {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProducts(productsData);
      setLoading(false);
    }, 500);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section id="marketplace" className="section-shell py-16 md:py-24">
      <SectionHeading
        eyebrow="Marketplace"
        title="Browse premium tools built for high-output digital work."
        description="Switch between products and your cart with a clean, centered toggle. Each tool is designed to feel credible, useful, and ready for real workflows."
        align="center"
      />

      <div className="mb-10 flex justify-center">
        <div className="inline-flex rounded-full border border-white/70 bg-white/80 p-2 shadow-sm backdrop-blur">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`btn rounded-full px-7 ${activeTab === 'products' ? 'btn-primary text-white' : 'btn-ghost'}`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cart')}
            className={`btn rounded-full px-7 ${activeTab === 'cart' ? 'btn-primary text-white' : 'btn-ghost'}`}
          >
            Cart
          </button>
        </div>
      </div>

      <div id="products">
        {activeTab === 'products' ? (
          <ProductGrid
            products={products}
            loading={loading}
            onAddToCart={onAddToCart}
            isInCart={isInCart}
          />
        ) : (
          <CartPanel
            cartItems={cartItems}
            totalPrice={totalPrice}
            onRemoveFromCart={onRemoveFromCart}
            onCheckout={onCheckout}
          />
        )}
      </div>
    </section>
  );
}

export default MarketplaceSection;
