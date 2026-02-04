import { createContext } from "react";
import type { Product } from "../../types/Product";

export type CartItem = {
  qty: number
} & Product;

export type CartContextType = {
  cartItems: CartItem[] | null;
  setCartItems: React.Dispatch<
    React.SetStateAction<CartItem[] | null>
  >;
  getCartLength: () => number;
  itemInCart: (itemId: number) => boolean;
  getItemQty: (itemId: number) => number;
  addToCart: (itemId: number) => void;
  removeFromCart: (itemId: number) => void;
  getCartTotal: () => string;
  deleteFromCart: (itemId: number) => void;
  clearCart: () => void;
  checkout: () => void;
};

const CartContext = createContext({} as CartContextType);

export default CartContext;
