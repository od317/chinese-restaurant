// app/page.tsx
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import Hero from "@/components/sections/Hero";
import MovingDish from "@/components/sections/MovingDish";

export default function Home() {
  return (
    <main className="max-w-screen overflow-x-hidden">
      <Hero />
      <FeaturedDishes />
      <MovingDish />
    </main>
  );
}
