"use client";

import { Home, ShoppingCart, ChefHat, Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/", icon: Home },
    { name: "Grocery", href: "/grocery-list", icon: ShoppingCart },
    { name: "Meal Plan", href: "/meal-plan", icon: ChefHat },
    { name: "Pantry", href: "/pantry", icon: Package },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-zinc-200 p-6">
      <h1 className="text-xl font-bold mb-8">Pantry</h1>

      <nav className="flex flex-col gap-3">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition
                ${
                  active
                    ? "bg-zinc-900 text-white"
                    : "hover:bg-zinc-100 text-zinc-600"
                }`}
            >
              <Icon size={18} />
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}