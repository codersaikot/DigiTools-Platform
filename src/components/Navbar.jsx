import { FiMenu, FiShoppingCart } from 'react-icons/fi';

function Navbar({ cartCount }) {
  const links = (
    <>
      <li><a href="#products">Products</a></li>
      <li><a href="#steps">How It Works</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#footer">Contact</a></li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 border-b border-white/50 bg-white/80 backdrop-blur-xl shadow-sm transition-shadow duration-300">
      <div className="navbar section-shell min-h-[78px] py-2">
        <div className="navbar-start">
          <div className="dropdown">
            <button tabIndex={0} className="btn btn-ghost lg:hidden" aria-label="Open navigation">
              <FiMenu className="text-xl" />
            </button>
            <ul
              tabIndex={0}
              className="menu dropdown-content z-[1] mt-3 w-56 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-soft"
            >
              {links}
            </ul>
          </div>
          <a href="#top" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500 text-lg font-bold text-white shadow-lg shadow-brand-200">
              D
            </div>
            <div>
              <p className="font-display text-lg font-bold text-ink">DigiTools</p>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Platform
              </p>
            </div>
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 rounded-full bg-white/70 px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm">
            {links}
          </ul>
        </div>

        <div className="navbar-end">
          <a
            href="#marketplace"
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-glass"
            aria-label="Cart"
          >
            <FiShoppingCart className="text-xl" />
            <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-500 px-1 text-xs font-bold text-white">
              {cartCount}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
