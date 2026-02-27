import Image from "next/image";
import carbs from "../public/images/carbs.jpg";
import protein from "../public/images/protein.jpg";
import vitamins from "../public/images/vitamins.jpg";
import fats from "../public/images/fats.jpg";

const nutrients = [
  { name: "Carbohydrates", img: carbs },
  { name: "Proteins", img: protein },
  { name: "Vitamins", img: vitamins },
  { name: "Healthy Fats", img: fats },
];

export default function NutrientCategories() {
  return (
    <section className="grid">
      {nutrients.map((n) => (
        <div key={n.name} className="card">
          <Image src={n.img} alt={n.name} />
          <h3>{n.name}</h3>
        </div>
      ))}
    </section>
  );
}