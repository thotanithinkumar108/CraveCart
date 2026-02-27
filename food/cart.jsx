"use client";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { total, rewardUnlocked } = useCart();

  return (
    <div>
      <h2>Total: ₹{total}</h2>
      {rewardUnlocked && <p>🌱 Plant Reward Included</p>}
      <a href="/checkout">Proceed to Checkout</a>
    </div>
  );
}