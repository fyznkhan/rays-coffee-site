"use client";

import { useMemo, useState } from "react";

type Category = "coffee" | "matcha" | "bakery";
type Tag = "Popular" | "New" | "Seasonal";

type MenuItemType = {
  name: string;
  desc: string;
  price: string;
  img: string;
  category: Category;
  tags?: Tag[];
};

export default function MenuPage() {
  const [query, setQuery] = useState("");

  const items: MenuItemType[] = [
    // Coffee
    {
      name: "Espresso",
      desc: "Rich, bold single shot",
      price: "£2.80",
      img: "/menu/espresso.jpeg",
      category: "coffee",
    },
    {
      name: "Cappuccino",
      desc: "Espresso, steamed milk, foam",
      price: "£3.90",
      img: "/menu/cappuccino.jpeg",
      category: "coffee",
      tags: ["Popular"],
    },
    {
      name: "Honey Latte",
      desc: "Smooth latte with warm honey",
      price: "£4.50",
      img: "/menu/honey-latte.jpg",
      category: "coffee",
      tags: ["Popular"],
    },
    {
      name: "Flat White",
      desc: "Velvety microfoam and espresso",
      price: "£3.80",
      img: "/menu/flat-white.webp",
      category: "coffee",
      tags: ["New"],
    },

    // Matcha
    {
      name: "Iced Matcha",
      desc: "Creamy, cold, and refreshing",
      price: "£5.25",
      img: "/menu/iced-matcha.jpeg",
      category: "matcha",
      tags: ["Popular"],
    },
    {
      name: "Matcha Latte",
      desc: "Smooth matcha with steamed milk",
      price: "£4.80",
      img: "/menu/matcha-latte.webp",
      category: "matcha",
      tags: ["Seasonal"],
    },

    // Bakery
    {
      name: "Chocolate Croissant",
      desc: "Flaky pastry filled with rich chocolate",
      price: "£3.75",
      img: "/menu/choco-croissant.jpg",
      category: "bakery",
      tags: ["Popular"],
    },
    {
      name: "Almond Croissant",
      desc: "Toasted almonds & sweet filling",
      price: "£3.90",
      img: "/menu/almond-croissant.jpeg",
      category: "bakery",
      tags: ["New"],
    },
    {
      name: "Blueberry Muffin",
      desc: "Soft, fresh-baked classic",
      price: "£3.20",
      img: "/menu/blueberry-muffin.jpg",
      category: "bakery",
    },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
    );
  }, [items, query]);

  const coffee = filtered.filter((i) => i.category === "coffee");
  const matcha = filtered.filter((i) => i.category === "matcha");
  const bakery = filtered.filter((i) => i.category === "bakery");

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-amber-600">
              Our Menu
            </h1>
            <p className="mt-3 text-zinc-600">
              Freshly brewed drinks and baked favorites.
            </p>
          </div>

          {/* Search */}
          <div className="w-full md:w-[360px]">
            <label className="text-sm font-medium text-zinc-800">
              Search menu
            </label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: latte, matcha, croissant..."
              className="mt-2 w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#coffee"
            className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:border-amber-400 hover:bg-amber-50"
          >
            Coffee
          </a>
          <a
            href="#matcha"
            className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:border-amber-400 hover:bg-amber-50"
          >
            Matcha
          </a>
          <a
            href="#bakery"
            className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:border-amber-400 hover:bg-amber-50"
          >
            Bakery
          </a>
        </div>

        {/* Sections */}
        <MenuSection id="coffee" title="Coffee" items={coffee} />
        <MenuSection id="matcha" title="Matcha" items={matcha} />
        <MenuSection id="bakery" title="Bakery" items={bakery} />

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="mt-10 rounded-3xl border border-zinc-200 bg-white p-8 text-center">
            <p className="text-lg font-bold">No items found</p>
            <p className="mt-2 text-sm text-zinc-600">
              Try a different search term.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function MenuSection({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: MenuItemType[];
}) {
  return (
    <section id={id} className="mt-14 scroll-mt-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="mt-2 text-sm text-zinc-600">
            {items.length} item{items.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <MenuItem key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

function MenuItem({
  name,
  desc,
  price,
  img,
  tags,
}: {
  name: string;
  desc: string;
  price: string;
  img: string;
  tags?: Tag[];
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="relative">
        <img
          src={img}
          alt={name}
          className="h-20 w-20 rounded-xl object-cover"
        />
        {tags && tags.length > 0 && (
          <div className="absolute -top-2 -left-2 flex flex-wrap gap-1">
            {tags.map((t) => (
              <Badge key={t} label={t} />
            ))}
          </div>
        )}
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold">{name}</h3>
          <span className="shrink-0 font-semibold text-amber-600">{price}</span>
        </div>
        <p className="mt-2 text-sm text-zinc-600">{desc}</p>
      </div>
    </div>
  );
}

function Badge({ label }: { label: Tag }) {
  const styles =
    label === "Popular"
      ? "bg-amber-500 text-white"
      : label === "New"
      ? "bg-zinc-900 text-white"
      : "bg-amber-100 text-amber-800 border border-amber-200";

  return (
    <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${styles}`}>
      {label}
    </span>
  );
}
