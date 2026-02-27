"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [total, setTotal] = useState(0);

  const addToCart = (price) => setTotal(total + price);

  const rewardUnlocked = total >= 1000;

  return (
    <CartContext.Provider value={{ total, addToCart, rewardUnlocked }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);