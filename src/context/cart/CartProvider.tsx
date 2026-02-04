import React from "react";
import CartContext, { type CartContextType } from "./CartContext";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { products } from "../../products";

export const CartProvider = ({ children }: React.PropsWithChildren) => {
  const [cartItems, setCartItems] = useLocalStorage<
    CartContextType["cartItems"]
  >("react-cart-system", []);

  const getCartLength = (): number => cartItems?.length ?? 0;

  const itemInCart = (itemId: number): boolean => {
    return cartItems?.find((p) => p.id === itemId) ? true : false;
  };

  const getItemQty = (itemId: number): number => {
    const getProd = cartItems?.find((p) => p.id === itemId);

    return getProd ? getProd.qty : 0;
  };

  const addToCart = (itemId: number): void => {
    const product = products.find((p) => p.id === itemId);
    if (!product) return;

    setCartItems((prev) => {
      const curr = prev ?? [];
      const existing = curr.find((item) => item.id === itemId);

      if (!existing) {
        return [...curr, { ...product, qty: 1 }];
      }

      return curr.map((item) =>
        item.id === itemId ? { ...item, qty: item.qty + 1 } : item,
      );
    });
  };

  const removeFromCart = (itemId: number): void => {
    const product = products.find((p) => p.id === itemId);
    if (!product) return;

    setCartItems((prev) => {
      const curr = prev ?? [];
      const existing = curr.find((item) => item.id === itemId);

      if (!existing) {
        return [...curr, { ...product, qty: 1 }];
      }

      if (existing && existing.qty != 1) {
        return curr.map((item) =>
          item.id === itemId ? { ...item, qty: item.qty - 1 } : item,
        );
      } else {
        return curr.filter((item) => item.id !== itemId);
      }
    });
  };

  const getCartTotal = (): string => {
    const total = (cartItems ?? []).reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );

    return total.toFixed(2);
  };

  const deleteFromCart = (itemId: number): void => {
    const product = products.find((p) => p.id === itemId);
    if (!product) return;

    setCartItems((prev) => {
      const curr = prev ?? [];
      return curr.filter((item) => item.id !== itemId);
    });
  };

  const clearCart = (): void => setCartItems([]);

  // This only clears the cart for now, add your logic for actual payment processing
  const checkout = (): void => clearCart();

  const contextData: CartContextType = {
    cartItems,
    setCartItems,
    getCartLength,
    itemInCart,
    getItemQty,
    addToCart,
    removeFromCart,
    getCartTotal,
    deleteFromCart,
    clearCart,
    checkout
  };

  return (
    <CartContext.Provider value={contextData}>{children}</CartContext.Provider>
  );
};
