import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 right-[-140px] h-[380px] w-[380px] rounded-full bg-amber-200/40 blur-3xl" />
          <div className="absolute -bottom-28 left-[-140px] h-[380px] w-[380px] rounded-full bg-amber-100/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Golden vibe • Fresh drinks • Cozy space
              </p>

              <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
                Your daily{" "}
                <span className="text-amber-600">coffee</span> ritual,
                perfected.
              </h1>

              <p className="mt-5 max-w-xl text-base text-zinc-600 md:text-lg">
                Coffee, matcha, and desserts — served fresh in a clean golden &
                white space in Rubery.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-amber-600"
                >
                  View Menu
                </Link>

                <Link
                  href="/contact"
                  className="rounded-xl border border-amber-500 px-6 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
                >
                  Get Directions
                </Link>
              </div>

              {/* Mini stats */}
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <p className="text-xs font-semibold text-zinc-500">Rating</p>
                  <p className="mt-1 text-sm font-semibold">★★★★★</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    (demo placeholder)
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <p className="text-xs font-semibold text-zinc-500">Hours</p>
                  <p className="mt-1 text-sm font-medium">Mon–Sat • 8:30–5</p>
                  <p className="mt-1 text-sm font-medium">Sun • 10–4</p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <p className="text-xs font-semibold text-zinc-500">Location</p>
                  <p className="mt-1 text-sm font-medium">Rubery</p>
                  <p className="mt-1 text-sm font-medium">Birmingham</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="md:justify-self-end">
              <div className="relative rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="/coffee-hero.jpg"
                    alt="Coffee shop"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-zinc-800 shadow">
                    ☕ Freshly brewed daily
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm font-semibold text-zinc-900">
                    Today’s Featured
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Honey Latte • Iced Matcha • Chocolate Croissant
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Popular this week
              </h2>
              <p className="mt-2 text-zinc-600">
                Fan favorites — perfect for your next visit.
              </p>
            </div>

            <Link
              href="/menu"
              className="hidden rounded-xl border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50 md:inline-flex"
            >
              View full menu
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <PopularCard
              img="/honey-latte.jpg"
              title="Honey Latte"
              price="£4.50"
              desc="Smooth espresso + steamed milk with honey."
            />
            <PopularCard
              img="/iced-matcha.jpg"
              title="Iced Matcha"
              price="£5.25"
              desc="Creamy matcha shaken cold and fresh."
            />
            <PopularCard
              img="/choco-croissant.jpg"
              title="Chocolate Croissant"
              price="£3.75"
              desc="Flaky pastry filled with rich chocolate."
            />
          </div>

          <div className="mt-8 md:hidden">
            <Link
              href="/menu"
              className="inline-flex w-full justify-center rounded-xl border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
            >
              View full menu
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Why Ray’s Coffee?
          </h2>
          <p className="mt-2 text-zinc-600">
            Simple ingredients, great taste, and a cozy place to relax.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <FeatureCard
              title="Quality ingredients"
              desc="Coffee and matcha made with carefully chosen ingredients."
            />
            <FeatureCard
              title="Cozy atmosphere"
              desc="A warm, clean space to meet friends or chill solo."
            />
            <FeatureCard
              title="Fresh every day"
              desc="Bakery treats and drinks served fresh with care."
            />
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            What customers say
          </h2>
          <p className="mt-2 text-zinc-600">
            (Demo reviews — we can replace with real reviews later.)
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <ReviewCard
              name="Aisha"
              text="Amazing coffee and the place is super clean. Loved the matcha!"
            />
            <ReviewCard
              name="James"
              text="Best latte in the area. Friendly staff and great vibes."
            />
            <ReviewCard
              name="Sana"
              text="Pastries are fresh and the honey latte is my favorite!"
            />
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Gallery
              </h2>
              <p className="mt-2 text-zinc-600">
                A glimpse of our coffee, matcha, and cozy space.
              </p>
            </div>

            <Link
              href="/gallery"
              className="hidden rounded-xl border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50 md:inline-flex"
            >
              View full gallery
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <img
              src="/gallery/g1.jpeg"
              alt="Gallery 1"
              className="h-40 w-full rounded-2xl object-cover"
            />
            <img
              src="/gallery/g2.jpeg"
              alt="Gallery 2"
              className="h-40 w-full rounded-2xl object-cover"
            />
            <img
              src="/gallery/g3.jpeg"
              alt="Gallery 3"
              className="h-40 w-full rounded-2xl object-cover"
            />
            <img
              src="/gallery/g4.jpeg"
              alt="Gallery 4"
              className="h-40 w-full rounded-2xl object-cover"
            />
          </div>

          <div className="mt-8 md:hidden">
            <Link
              href="/gallery"
              className="inline-flex w-full justify-center rounded-xl border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
            >
              View full gallery
            </Link>
          </div>
        </div>
      </section>

      {/* VISIT TEASER */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="rounded-3xl border border-zinc-200 bg-amber-50 p-8">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Visit us today
            </h2>
            <p className="mt-2 text-zinc-700">
              202-204 New Rd, Rubery, Birmingham B45 9JA • 07951 697887
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600"
              >
                Contact & Map
              </Link>

              <a
                href="tel:07951697887"
                className="rounded-xl border border-amber-500 px-6 py-3 text-sm font-semibold text-amber-700 hover:bg-white"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function PopularCard({
  img,
  title,
  price,
  desc,
}: {
  img: string;
  title: string;
  price: string;
  desc: string;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <img src={img} alt={title} className="h-52 w-full object-cover" />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="shrink-0 text-sm font-semibold text-amber-600">
            {price}
          </p>
        </div>
        <p className="mt-2 text-sm text-zinc-600">{desc}</p>
      </div>
    </div>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <p className="text-lg font-bold">{title}</p>
      <p className="mt-2 text-sm text-zinc-600">{desc}</p>
    </div>
  );
}

function ReviewCard({ name, text }: { name: string; text: string }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-zinc-900">{name}</p>
      <p className="mt-3 text-sm text-zinc-600">“{text}”</p>
      <div className="mt-4 text-amber-500">★★★★★</div>
    </div>
  );
}
