import { useMemo, useState } from 'react';

function useCart() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    let added = false;

    setCartItems((current) => {
      const exists = current.some((item) => item.id === product.id);

      if (exists) {
        return current;
      }

      added = true;
      return [...current, product];
    });

    return added;
  };

  const removeFromCart = (id) => {
    setCartItems((current) => current.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price, 0),
    [cartItems],
  );

  return {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    cartCount: cartItems.length,
    totalPrice,
  };
}

export default useCart;
