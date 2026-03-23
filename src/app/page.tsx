"use client";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Slider from "../components/Slider/Slider";
import { useStore } from "@/store/useStore";

export default function Home() {
  const products = useStore((state) => state.products);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  const popularProducts = products.slice(0, 8);

  return (
    <main className="space-y-12 py-4">
      <section>
        <Slider />
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#0F172A]">Свежий лут</h1>
          <a
            href="/catalog"
            className="text-violet-600 font-semibold hover:text-violet-500 transition-colors"
          >
            Смотреть всё →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {popularProducts.map((product) => (
            <div key={product.id} className="h-full">
              <ProductCard
                id={product.id}
                img={product.img}
                title={product.title}
                description={
                  product.description || "Описание скрыто туманом войны"
                }
                basePrice={product.basePrice}
                discountPercent={product.discountPercent}
                rating={product.rating || 5}
                categories={product.categories}
              />
            </div>
          ))}
        </div>

        {popularProducts.length === 0 && (
          <div className="text-center py-16 bg-white/40 backdrop-blur-md rounded-3xl border border-white/60 mt-8 shadow-sm">
            <p className="text-[#64748B] text-lg">
              Инвентарь пуст. Добавь товары через раздел продажи!
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
