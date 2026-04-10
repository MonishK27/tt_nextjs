export default function Home() {
  const features = [
    {
      title: "Fast by Default",
      text: "Pages load quickly with optimized rendering and built-in performance tools.",
    },
    {
      title: "Clean Structure",
      text: "A simple layout and reusable sections make the app easy to grow.",
    },
    {
      title: "Ready to Expand",
      text: "This starter can turn into a portfolio, business page, or product site.",
    },
  ];

  const stats = [
    { label: "Pages", value: "3+" },
    { label: "Elements", value: "6" },
    { label: "Setup Time", value: "Minutes" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <nav className="mb-16 flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight">Demo Site</div>
          <div className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </nav>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-sm text-sky-300">
              Modern Web Experience
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              A simple Next.js demo site.
            </h1>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 shadow-lg transition hover:scale-[1.02]">
                Get Started
              </button>
              <button className="rounded-2xl border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10">
                View Demo
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <div className="rounded-2xl bg-slate-900 p-6">
              <div className="mb-6 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="space-y-4">
                <div className="rounded-xl bg-slate-800 p-4">
                  <div className="text-sm text-slate-400">Landing Page</div>
                  <div className="mt-2 text-lg font-semibold">Responsive Section</div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {stats.map((item) => (
                    <div key={item.label} className="rounded-xl bg-slate-800 p-4 text-center">
                      <div className="text-l font-bold text-sky-300 ">{item.value}</div>
                      <div className="mt-1 text-sm text-slate-400">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold">Features</h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          This demo focuses on a clean design, readable layout, and simple structure.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-slate-300">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">About This Demo</h2>
            <p className="mt-4 text-slate-300">
              It shows how quickly a presentable interface can be built with modern tools.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 p-8">
            <p className="text-lg font-medium">
              Minimal layout, responsive sections, and reusable content blocks.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-3 text-slate-300">
            kuikel.2@osu.edu.com
          </p>
        </div>
      </section>
    </main>
  );
}
