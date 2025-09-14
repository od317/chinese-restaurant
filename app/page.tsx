// app/page.tsx
import LazyRamenScene from "@/components/3d/LazyRamenScene";
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import Hero from "@/components/sections/Hero";
import MovingDish from "@/components/sections/MovingDish";

export default function Home() {
  return (
    <main className="max-w-screen overflow-x-hidden">
      <Hero />
      <FeaturedDishes />
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Signature Ramen
            </h2>
            <p className="text-xl text-foreground max-w-3xl mx-auto">
              Experience our authentic ramen noodles in immersive 3D. Rotate,
              zoom, and explore our delicious dish from every angle.
            </p>
          </div>

          <LazyRamenScene />
        </div>
      </section>
      <MovingDish />
    </main>
  );
}
