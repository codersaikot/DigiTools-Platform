import { FiShoppingBag, FiTrash2 } from 'react-icons/fi';

function CartPanel({ cartItems, totalPrice, onRemoveFromCart, onCheckout }) {
  return (
    <div className="mx-auto max-w-4xl">
      {cartItems.length === 0 ? (
        <div className="glass-card rounded-[2rem] px-8 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-2xl text-brand-700">
            <FiShoppingBag />
          </div>
          <h3 className="mt-6 font-display text-2xl font-bold text-ink">Your cart is empty</h3>
          <p className="mt-3 text-slate-600">
            Start by exploring the product list and add the tools that match your workflow.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="glass-card flex flex-col gap-4 rounded-[2rem] p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{item.name}</h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {item.period} plan
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <p className="text-2xl font-extrabold text-ink">${item.price}</p>
                  <button
                    type="button"
                    onClick={() => onRemoveFromCart(item)}
                    className="btn btn-outline btn-error rounded-full"
                  >
                    <FiTrash2 />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-[2rem] p-6">
            <div className="flex flex-col gap-3 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-lg font-semibold">
                Total selected products: <span className="font-extrabold text-ink">{cartItems.length}</span>
              </p>
              <p className="text-lg font-semibold">
                Total price: <span className="text-3xl font-extrabold text-brand-700">${totalPrice}</span>
              </p>
            </div>
            <button type="button" onClick={onCheckout} className="btn btn-primary mt-6 rounded-full px-8 text-white">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPanel;
