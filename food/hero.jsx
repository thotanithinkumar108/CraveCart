import Image from "next/image";
import heroImg from "../public/images/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Eat Smart. Live Healthy. Grow Green.</h1>
        <p>Nutrient-based food delivery for a healthier you</p>
        <a href="/menu" className="btn">Order Healthy Food</a>
      </div>
      <Image src={heroImg} alt="Healthy food with plants" />
    </section>
  );
}