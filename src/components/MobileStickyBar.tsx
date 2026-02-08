import Link from "next/link";

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl gap-3 px-4 py-3">
        <a
          href="tel:07951697887"
          className="flex-1 rounded-xl bg-amber-500 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-amber-600"
        >
          Call Now
        </a>

        <Link
          href="/contact"
          className="flex-1 rounded-xl border border-amber-500 px-4 py-3 text-center text-sm font-semibold text-amber-700 hover:bg-amber-50"
        >
          Directions
        </Link>
      </div>
    </div>
  );
}
