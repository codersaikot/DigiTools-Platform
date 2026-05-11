import { FiCheck } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { pricingPlans } from '../data/pricingPlans';

function PricingSection() {
  return (
    <section id="pricing" className="section-shell py-16 md:py-24">
      <SectionHeading
        eyebrow="Pricing"
        title="Choose a plan that matches your pace of growth."
        description="Whether you are buying a few assets or scaling a full creative stack, these plans keep the experience flexible."
        align="center"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <article
            key={plan.id}
            className={`relative rounded-[2rem] border p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-soft ${
              plan.popular
                ? 'border-brand-400 bg-brand-600 text-white'
                : 'border-white/60 bg-white/80 text-ink backdrop-blur-xl'
            }`}
          >
            {plan.popular ? (
              <span className="badge badge-warning absolute right-6 top-6 border-none px-4 py-3 font-semibold text-amber-950">
                Popular
              </span>
            ) : null}
            <h3 className="font-display text-3xl font-bold">{plan.name}</h3>
            <p className={`mt-3 leading-7 ${plan.popular ? 'text-white/80' : 'text-slate-600'}`}>
              {plan.description}
            </p>
            <div className="mt-8 flex items-end gap-2">
              <span className="text-5xl font-extrabold">{plan.price}</span>
              <span className={`mb-1 font-semibold ${plan.popular ? 'text-white/70' : 'text-slate-500'}`}>
                / month
              </span>
            </div>
            <ul className="mt-8 space-y-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <FiCheck className="mt-1 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`btn mt-10 w-full rounded-full ${
                plan.popular ? 'border-white bg-white text-brand-700 hover:bg-mist' : 'btn-primary text-white'
              }`}
            >
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PricingSection;
