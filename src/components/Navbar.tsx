"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function NavItem({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={
        isActive
          ? "text-amber-700 font-semibold"
          : "hover:text-amber-600"
      }
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-amber-600"
        >
          Ray’s Coffee
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-zinc-700">
          <NavItem href="/" label="Home" />
          <NavItem href="/menu" label="Menu" />
          <NavItem href="/about" label="About" />
          <NavItem href="/gallery" label="Gallery" />

          <Link
            href="/contact"
            className={
              pathname === "/contact"
                ? "rounded-full border border-amber-500 bg-amber-50 px-4 py-2 text-amber-700"
                : "rounded-full border border-amber-500 px-4 py-2 text-amber-600 hover:bg-amber-50"
            }
          >
            Visit Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
