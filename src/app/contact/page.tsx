export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight text-amber-600">
          Visit Us
        </h1>
        <p className="mt-3 text-zinc-600">
          Find us in Rubery, check opening hours, or send a message.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* LEFT */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard
                label="Address"
                value={
                  <>
                    202-204 New Rd, Rubery
                    <br />
                    Birmingham B45 9JA
                  </>
                }
                icon="📍"
                className="sm:col-span-2"
              />

              <InfoCard
                label="Phone"
                value={
                  <a
                    href="tel:07951697887"
                    className="font-semibold text-amber-700 hover:text-amber-800"
                  >
                    07951 697887
                  </a>
                }
                icon="📞"
              />

              <InfoCard
                label="Social"
                value={
                  <div className="space-y-2">
                    <a
                      href="https://www.instagram.com/rayscoffee25/"
                      target="_blank"
                      rel="noreferrer"
                      className="block font-semibold text-amber-700 hover:text-amber-800"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.tiktok.com/@rayscoffee25"
                      target="_blank"
                      rel="noreferrer"
                      className="block font-semibold text-amber-700 hover:text-amber-800"
                    >
                      TikTok
                    </a>
                  </div>
                }
                icon="✨"
              />

              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-50 text-lg">
                    🕒
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">
                      Opening Hours
                    </p>
                    <p className="text-sm text-zinc-600">
                      Updated weekly (demo)
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-y-2 text-sm text-zinc-700">
                  <span className="font-medium">Monday</span>
                  <span>8:30am – 5pm</span>

                  <span className="font-medium">Tuesday</span>
                  <span>8:30am – 5pm</span>

                  <span className="font-medium">Wednesday</span>
                  <span>8:30am – 5pm</span>

                  <span className="font-medium">Thursday</span>
                  <span>8:30am – 5pm</span>

                  <span className="font-medium">Friday</span>
                  <span>8:30am – 5pm</span>

                  <span className="font-medium">Saturday</span>
                  <span>8:30am – 5pm</span>

                  <span className="font-medium">Sunday</span>
                  <span>10am – 4pm</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="tel:07951697887"
                    className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-600"
                  >
                    Call Now
                  </a>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=202-204%20New%20Rd,%20Rubery,%20Birmingham%20B45%209JA"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-amber-500 px-5 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form (UI only for now) */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="text-xl font-bold">Send us a message</h2>
                  <p className="mt-2 text-sm text-zinc-600">
                    (Demo form — we can connect this to database later.)
                  </p>
                </div>
                <div className="hidden rounded-2xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 md:block">
                  Fast reply
                </div>
              </div>

              <form className="mt-6 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Message</label>
                  <textarea
                    placeholder="Write your message..."
                    rows={5}
                    className="mt-2 w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="button"
                  className="w-full rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-600"
                >
                  Send Message
                </button>

                <p className="text-xs text-zinc-500">
                  Tip: Later we’ll save messages to Neon DB using Server Actions
                  (no API routes).
                </p>
              </form>
            </div>
          </div>

          {/* RIGHT — MAP */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-3 shadow-sm">
            <div className="overflow-hidden rounded-2xl">
              <iframe
                title="Map"
                src="https://www.google.com/maps?q=202-204%20New%20Rd,%20Rubery,%20Birmingham%20B45%209JA&output=embed"
                width="100%"
                height="520"
                loading="lazy"
                className="block"
              />
            </div>

            <div className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold">Find us easily</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=202-204%20New%20Rd,%20Rubery,%20Birmingham%20B45%209JA"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600"
                >
                  Get Directions
                </a>
              </div>
              <p className="mt-2 text-sm text-zinc-600">
                202-204 New Rd, Rubery, Birmingham B45 9JA
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function InfoCard({
  label,
  value,
  icon,
  className = "",
}: {
  label: string;
  value: React.ReactNode;
  icon: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-50 text-lg">
          {icon}
        </div>
        <div>
          <p className="text-xs font-semibold text-zinc-500">{label}</p>
          <div className="mt-2 text-sm text-zinc-800">{value}</div>
        </div>
      </div>
    </div>
  );
}
