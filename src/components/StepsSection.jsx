import { FiCheckCircle, FiShoppingCart, FiTool } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { steps } from '../data/steps';

const iconMap = {
  choose: FiTool,
  cart: FiShoppingCart,
  checkout: FiCheckCircle,
};

function StepsSection() {
  return (
    <section id="steps" className="section-shell py-16 md:py-24">
      <SectionHeading
        eyebrow="How It Works"
        title="A simple three-step flow that keeps buying friction low."
        description="The purchase experience is designed to feel clear, fast, and reassuring from the first click to checkout."
        align="center"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = iconMap[step.icon];
          return (
            <div key={step.id} className="relative">
              {index < steps.length - 1 ? (
                <div className="absolute left-[calc(100%-1rem)] top-16 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-brand-300 to-transparent lg:block" />
              ) : null}
              <article className="glass-card fade-section relative rounded-[2rem] p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl text-brand-700">
                    <Icon />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-[0.24em] text-brand-600">
                    Step {step.id}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StepsSection;
