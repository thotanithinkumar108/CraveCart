"use client";
import { useCart } from "../context/CartContext";
import Image from "next/image";
import plant from "../public/images/plant.png";

export default function EcoReward() {
  const { total, rewardUnlocked } = useCart();

  return (
    <section className="eco">
      <Image src={plant} alt="Plant reward" />
      {rewardUnlocked ? (
        <h2>🎉 Free Plant Unlocked 🌱</h2>
      ) : (
        <h2>₹{1000 - total} more to get a free plant</h2>
      )}
    </section>
  );
}