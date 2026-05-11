import {
  FiCheckCircle,
  FiCode,
  FiEdit3,
  FiFileText,
  FiLayers,
  FiSearch,
  FiShare2,
  FiStar,
} from 'react-icons/fi';

const iconMap = {
  resume: FiFileText,
  design: FiLayers,
  seo: FiSearch,
  portfolio: FiCode,
  social: FiShare2,
  wireframe: FiEdit3,
  analyzer: FiCheckCircle,
  content: FiStar,
};

function ProductCard({ product, onAddToCart, isAdded, delay }) {
  const Icon = iconMap[product.icon] || FiStar;

  return (
    <article
      className="glass-card fade-section flex h-full flex-col rounded-[2rem] p-6 transition duration-300 hover:-translate-y-2 hover:shadow-soft"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl text-brand-700">
          <Icon />
        </div>
        <span className={`badge badge-${product.tagType} badge-lg border-none px-4 py-3 font-semibold`}>
          {product.tag}
        </span>
      </div>

      <div className="mt-6 flex-1">
        <h3 className="font-display text-2xl font-bold text-ink">{product.name}</h3>
        <p className="mt-3 leading-7 text-slate-600">{product.description}</p>

        <div className="mt-5 flex items-end gap-2">
          <span className="text-3xl font-extrabold text-ink">${product.price}</span>
          <span className="mb-1 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            / {product.period}
          </span>
        </div>

        <ul className="mt-6 space-y-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
              <FiCheckCircle className="mt-1 shrink-0 text-brand-600" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onAddToCart(product)}
        className={`btn mt-8 rounded-full ${isAdded ? 'btn-success text-white' : 'btn-primary text-white'}`}
      >
        {isAdded ? 'Added to Cart' : 'Buy Now'}
      </button>
    </article>
  );
}

export default ProductCard;
