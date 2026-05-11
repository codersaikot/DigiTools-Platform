import bannerImage from '../../assets/banner.png';
import { FiArrowRight, FiPlayCircle } from 'react-icons/fi';

function HeroBanner() {
  return (
    <section id="top" className="section-shell py-16 md:py-24">
      <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-white/60 bg-hero-glow bg-white/70 p-8 shadow-soft backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
        <div className="fade-section">
          <span className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
            Premium digital marketplace for creators and teams
          </span>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl xl:text-6xl">
            Buy smarter digital tools that turn busy work into growth.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            DigiTools Platform brings together high-value templates, AI kits, and workflow products in one polished buying experience built for modern professionals.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className="btn btn-primary rounded-full px-8 text-white">
              Explore Products
              <FiArrowRight className="text-lg" />
            </a>
            <a href="#pricing" className="btn btn-outline rounded-full px-8">
              <FiPlayCircle className="text-lg" />
              View Pricing
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-slate-500">
            <span>Instant access</span>
            <span>Secure checkout flow</span>
            <span>Built for modern SaaS buyers</span>
          </div>
        </div>

        <div className="relative fade-section">
          <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="glass-card relative mx-auto max-w-xl rounded-[2rem] p-5">
            <img
              src={bannerImage}
              alt="Digital tools hero illustration"
              className="mx-auto w-full max-w-lg animate-float object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
