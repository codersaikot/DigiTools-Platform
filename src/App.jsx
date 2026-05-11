import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomePage from './pages/HomePage';
import useCart from './hooks/useCart';

function App() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    cartCount,
    totalPrice,
  } = useCart();

  const handleAddToCart = (product) => {
    const wasAdded = addToCart(product);

    if (wasAdded) {
      toast.success(`${product.name} added to cart`);
      return;
    }

    toast.info(`${product.name} is already in your cart`);
  };

  const handleRemoveFromCart = (product) => {
    removeFromCart(product.id);
    toast.error(`${product.name} removed from cart`);
  };

  const handleCheckout = () => {
    if (!cartItems.length) {
      toast.info('Your cart is empty. Add a tool to continue.');
      return;
    }

    clearCart();
    toast.success('Checkout complete. Your cart has been cleared.');
  };

  return (
    <>
      <HomePage
        cartCount={cartCount}
        cartItems={cartItems}
        totalPrice={totalPrice}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
        isInCart={isInCart}
      />
      <ToastContainer
        position="top-right"
        autoClose={2400}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
