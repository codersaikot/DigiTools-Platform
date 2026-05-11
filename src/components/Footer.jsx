import { FiFacebook, FiGithub, FiInstagram, FiLinkedin, FiSend } from 'react-icons/fi';

function Footer() {
  return (
    <footer id="footer" className="mt-8 border-t border-white/50 bg-ink text-white">
      <div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-lg font-bold text-white">
              D
            </div>
            <div>
              <p className="font-display text-xl font-bold">DigiTools Platform</p>
              <p className="text-sm text-white/60">Buy premium tools with confidence</p>
            </div>
          </div>
          <p className="mt-5 max-w-md leading-7 text-white/70">
            A modern digital tools marketplace for creators, marketers, designers, and growth-minded teams.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-white/70">
            <li><a href="#products" className="transition hover:text-white">Products</a></li>
            <li><a href="#steps" className="transition hover:text-white">How It Works</a></li>
            <li><a href="#pricing" className="transition hover:text-white">Pricing</a></li>
            <li><a href="#top" className="transition hover:text-white">Back to top</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold">Newsletter</h3>
          <p className="mt-4 text-white/70">Get launch updates, fresh tool drops, and curated productivity picks.</p>
          <div className="mt-5 flex rounded-full border border-white/10 bg-white/10 p-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/45"
            />
            <button type="button" className="btn btn-primary rounded-full border-none text-white">
              <FiSend />
            </button>
          </div>
          <div className="mt-6 flex gap-3">
            {[FiFacebook, FiInstagram, FiGithub, FiLinkedin].map((Icon, index) => (
              <a
                key={index}
                href="/"
                onClick={(event) => event.preventDefault()}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg text-white transition hover:bg-brand-500"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        Copyright © 2026 DigiTools Platform. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
