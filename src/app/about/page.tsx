import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* HEADER */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
            About Ray’s Coffee
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
            A cozy spot for your{" "}
            <span className="text-amber-600">daily ritual</span>.
          </h1>

          <p className="mt-5 max-w-2xl text-base text-zinc-600 md:text-lg">
            We’re all about simple, quality coffee, smooth matcha, and fresh
            bakery — served in a clean golden & white space that feels calm and
            welcoming.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600"
            >
              View Menu
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-amber-500 px-6 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
            >
              Visit Us
            </Link>
          </div>
        </div>
      </section>

      {/* STORY + IMAGE */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Our story
            </h2>
            <p className="mt-4 text-zinc-600">
              Ray’s Coffee is built around the idea that great coffee doesn’t
              need to be complicated — just consistent, fresh, and made with
              care.
            </p>
            <p className="mt-4 text-zinc-600">
              Whether you’re popping in for an espresso, relaxing with a matcha,
              or treating yourself to something sweet, we want every visit to
              feel like a small reset in your day.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <img
              src="/gallery/g2.jpeg"
              alt="Coffee making"
              className="h-[320px] w-full object-cover md:h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            What we stand for
          </h2>
          <p className="mt-2 text-zinc-600">
            A simple promise: quality, comfort, and good vibes.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Card
              title="Quality ingredients"
              desc="Coffee and matcha made with carefully chosen ingredients."
            />
            <Card
              title="Warm & welcoming"
              desc="A clean, cozy space to meet friends or chill solo."
            />
            <Card
              title="Fresh every day"
              desc="Bakery treats and drinks served fresh with care."
            />
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="rounded-3xl border border-zinc-200 bg-amber-50 p-8">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Come for the coffee, stay for the vibe.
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
              <Link
                href="/gallery"
                className="rounded-xl border border-amber-500 px-6 py-3 text-sm font-semibold text-amber-700 hover:bg-white"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <p className="text-lg font-bold">{title}</p>
      <p className="mt-2 text-sm text-zinc-600">{desc}</p>
    </div>
  );
}
