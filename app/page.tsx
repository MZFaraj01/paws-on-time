// app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* NAVBAR */}
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400 text-slate-950 font-bold">
              🐾
            </span>
            <span className="text-lg font-semibold tracking-tight">
              PawsOnTime
            </span>
          </div>
          <a
            href="#cta"
            className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300"
          >
            Book a walk
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-16 md:flex-row md:items-center">
        <div className="space-y-6 md:w-1/2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Dog walking, done right
          </p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Reliable dog walkers for busy humans.
          </h1>
          <p className="text-sm text-slate-300 md:text-base">
            PawsOnTime matches vetted walkers with your schedule, so your dog
            never misses their daily adventure.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-300"
            >
              Get started in 2 minutes
            </a>
            <button className="rounded-full border border-slate-700 px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500">
              Learn how it works
            </button>
          </div>
          <p className="text-xs text-slate-400">
            Trusted by 1,200+ dog parents • Average rating 4.9/5
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-sm text-slate-200 shadow-xl md:mt-0 md:w-1/2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Next available walks
          </p>
          <ul className="mt-3 space-y-3">
            <li className="flex items-center justify-between">
              <span>Today · 5:30 PM</span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">
                2 spots left
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Tomorrow · 7:00 AM</span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                Morning pack walk
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Tomorrow · 6:00 PM</span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                Solo walk
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-xl font-semibold tracking-tight">
          Why dog parents choose PawsOnTime
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm">
            <h3 className="text-sm font-semibold">Vetted walkers</h3>
            <p className="mt-2 text-xs text-slate-300">
              Background checks, references, and trial walks before they walk
              your dog.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm">
            <h3 className="text-sm font-semibold">Live walk tracking</h3>
            <p className="mt-2 text-xs text-slate-300">
              Get live updates, photos, and a route map after every walk.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm">
            <h3 className="text-sm font-semibold">Flexible scheduling</h3>
            <p className="mt-2 text-xs text-slate-300">
              One-off walks, regular slots, or last-minute bookings that fit
              your week.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-xl font-semibold tracking-tight">What dog parents say</h2>
        <p className="mt-2 text-xs text-slate-400">Real reviews from customers who trust PawsOnTime.</p>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm">
            <p className="text-sm text-slate-200">“Our pup used to be anxious on walks — since PawsOnTime, he’s calmer and happier. The walker sends photos every time.”</p>
            <div className="mt-3 text-xs text-slate-400">— Emma • 3 dogs</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm">
            <p className="text-sm text-slate-200">“Fast booking, great communication, and our walker is just brilliant. Highly recommend for busy weekdays.”</p>
            <div className="mt-3 text-xs text-slate-400">— Marcus • 1 dog</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-sm">
            <p className="text-sm text-slate-200">“Excellent service and flexible slots. My dog loves the group walks — comes back exhausted and content.”</p>
            <div className="mt-3 text-xs text-slate-400">— Priya • 2 dogs</div>
          </div>
        </div>
      </section>

      {/* PRICING / CTA */}
      <section
        id="cta"
        className="mx-auto max-w-5xl px-4 pb-20 md:pb-24"
      >
        <div className="rounded-3xl border border-emerald-400/40 bg-linear-to-r from-emerald-500/20 via-slate-900 to-slate-900 p-6 md:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                Ready for happier walks?
              </h2>
              <p className="mt-2 text-xs text-slate-100 md:text-sm">
                Tell us your dog&apos;s age, size, and routine. We&apos;ll match
                you with a walker in under 24 hours.
              </p>
            </div>
            <div className="space-y-2 text-xs text-slate-100">
              <p>
                <span className="text-lg font-semibold">£15</span> per 30-minute
                walk
              </p>
              <a
                href="mailto:hello@pawson.time?subject=Book%20a%20walk"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-300"
              >
                Book your first walk
              </a>
              <p className="text-[11px] text-emerald-100/80">
                First walk 50% off for new customers.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6 text-[11px] text-slate-400">
          <span>© {new Date().getFullYear()} PawsOnTime</span>
          <span>Made with ❤️ and too much coffee.</span>
        </div>
      </footer>
    </main>
  );
}
