import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="text-xl font-bold text-amber-600">Ray’s Coffee</p>
            <p className="mt-3 max-w-md text-sm text-zinc-600">
              Coffee • Matcha • Desserts • Cozy vibes. A minimal golden & white
              spot in Rubery for your daily ritual.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/rayscoffee25/"
                target="_blank"
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 hover:border-amber-300 hover:text-amber-700"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@rayscoffee25"
                target="_blank"
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-700 hover:border-amber-300 hover:text-amber-700"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-sm font-semibold text-zinc-900">Explore</p>
            <div className="mt-4 space-y-2 text-sm">
              <Link href="/" className="block text-zinc-600 hover:text-amber-700">
                Home
              </Link>
              <Link href="/menu" className="block text-zinc-600 hover:text-amber-700">
                Menu
              </Link>
              <Link
                href="/gallery"
                className="block text-zinc-600 hover:text-amber-700"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="block text-zinc-600 hover:text-amber-700"
              >
                Visit Us
              </Link>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="text-sm font-semibold text-zinc-900">Visit</p>
            <div className="mt-4 space-y-2 text-sm text-zinc-600">
              <p>202-204 New Rd, Rubery</p>
              <p>Birmingham B45 9JA</p>

              <a href="tel:07951697887" className="block text-amber-700">
                07951 697887
              </a>

              <p className="pt-2 text-sm font-semibold text-zinc-900">Hours</p>
              <p>Mon–Sat: 8:30am–5pm</p>
              <p>Sun: 10am–4pm</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Ray’s Coffee. All rights reserved.</p>
          <p className="text-zinc-500">
            Demo website created for portfolio practice.
          </p>
        </div>
      </div>
    </footer>
  );
}
