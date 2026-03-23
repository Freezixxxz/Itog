"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
// Достаем наши данные из хранилища
import { useStore } from "../../providers/StoreProvider";
// Импортируем наш переключатель темы (проверь, правильный ли путь у тебя к нему)
import ThemeToggle from "../ThemeToggle";

const TopMenu = () => {
  // Вытаскиваем количество товаров в корзине и массив избранного
  const { cartCount, favorites } = useStore();

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      {/* Кнопка ночного режима */}
      <ThemeToggle />

      {/* Кнопка "Избранное" */}
      <Link
        href="/favorites"
        className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8] hover:bg-[#F6F8FC] dark:hover:bg-[#0F172A] hover:text-red-500 dark:hover:text-red-400 transition-all active:scale-95 shadow-sm"
      >
        <Heart className="w-5 h-5" />

        {/* Красный кружок (показывается только если в избранном есть товары) */}
        {favorites.length > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full border-2 border-white dark:border-[#1E293B] shadow-sm animate-in zoom-in duration-200">
            {favorites.length}
          </span>
        )}
      </Link>

      {/* Кнопка "Корзина" */}
      <Link
        href="/cart"
        className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-[#64748B] dark:text-[#94A3B8] hover:bg-[#F6F8FC] dark:hover:bg-[#0F172A] hover:text-[#4F46E5] dark:hover:text-indigo-400 transition-all active:scale-95 shadow-sm"
      >
        <ShoppingCart className="w-5 h-5" />

        {/* Красный кружок (показывается только если в корзине есть товары) */}
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-[#4F46E5] text-white text-[11px] font-bold px-2 py-0.5 rounded-full border-2 border-white dark:border-[#1E293B] shadow-sm animate-in zoom-in duration-200">
            {cartCount}
          </span>
        )}
      </Link>
    </div>
  );
};

export default TopMenu;
