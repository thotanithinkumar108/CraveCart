"use client";
import { useCart } from "../../context/CartContext";

export default function Menu() {
  const { addToCart } = useCart();

  return (
    <div className="grid">
      <div className="card">
        <h3>Protein Power Bowl</h3>
        <p>320 kcal • High Protein</p>
        <button onClick={() => addToCart(380)}>Add ₹380</button>
      </div>
    </div>
  );
}