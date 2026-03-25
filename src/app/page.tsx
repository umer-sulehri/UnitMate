// src/app/page.tsx
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  { icon: "📏", title: "Length", desc: "mm, m, km, ft, mi & more", color: "from-blue-500/20 to-cyan-400/10", border: "border-blue-500/20" },
  { icon: "⚖️", title: "Weight", desc: "mg, g, kg, lb, oz & more", color: "from-green-500/20 to-emerald-400/10", border: "border-green-500/20" },
  { icon: "🧪", title: "Volume", desc: "mL, L, gal, cup, fl oz", color: "from-cyan-500/20 to-teal-400/10", border: "border-cyan-500/20" },
  { icon: "🌡️", title: "Temperature", desc: "°C, °F, K, °R", color: "from-orange-500/20 to-amber-400/10", border: "border-orange-500/20" },
  { icon: "🚀", title: "Speed", desc: "m/s, km/h, mph, knots", color: "from-purple-500/20 to-violet-400/10", border: "border-purple-500/20" },
  { icon: "⏱️", title: "Time", desc: "ms, s, min, h, day, year", color: "from-pink-500/20 to-rose-400/10", border: "border-pink-500/20" },
  { icon: "🗺️", title: "Area", desc: "m², km², acre, hectare", color: "from-indigo-500/20 to-blue-400/10", border: "border-indigo-500/20" },
  { icon: "💾", title: "Digital", desc: "bit, B, KB, MB, GB, TB", color: "from-slate-500/20 to-gray-400/10", border: "border-slate-500/20" },
  { icon: "⚡", title: "Energy", desc: "J, kJ, cal, kWh, BTU", color: "from-yellow-500/20 to-amber-400/10", border: "border-yellow-500/20" },
  { icon: "🌬️", title: "Pressure", desc: "Pa, bar, atm, psi, mmHg", color: "from-red-500/20 to-orange-400/10", border: "border-red-500/20" },
  { icon: "💱", title: "Currency", desc: "50+ live exchange rates", color: "from-emerald-500/20 to-green-400/10", border: "border-emerald-500/20" },
];

const stats = [
  { value: "10+", label: "Unit Categories" },
  { value: "100+", label: "Units Supported" },
  { value: "50+", label: "Live Currencies" },
  { value: "∞", label: "Conversions" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <main className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2 px-4 py-2 glass rounded-full border border-brand-500/20 text-sm">
              <div className="pulse-dot" />
              <span className="text-white/60">Real-time currency rates</span>
              <span className="text-brand-400">· Always Fresh</span>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4">
              <span className="text-white">Convert </span>
              <span className="text-gradient">Anything</span>
              <span className="text-white">,</span>
              <br />
              <span className="text-white">Instantly.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              The most beautiful unit converter on the web. 10 categories,
              100+ units, and live currency exchange rates — all in one sleek tool.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/converter"
              id="start-converting-btn"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-brand-gradient text-white font-bold text-lg rounded-2xl shadow-2xl shadow-brand-500/30 hover:shadow-brand-500/50 hover:scale-105 transition-all duration-300"
            >
              <span>Start Converting</span>
              <svg className="group-hover:translate-x-1 transition-transform" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <Link
              href="/converter?cat=currency"
              className="flex items-center justify-center gap-3 px-8 py-4 glass text-white/80 font-semibold text-lg rounded-2xl border border-white/10 hover:border-white/20 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              <span>💱</span>
              <span>Currency Rates</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-5 text-center border border-white/[0.06] hover:border-brand-500/20 transition-all duration-300">
                <div className="text-3xl font-black text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Feature grid */}
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">
              <span className="text-white">Everything you need to </span>
              <span className="text-gradient">convert</span>
            </h2>
            <p className="text-center text-white/40 text-sm mb-8">Click any category to start converting instantly</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {features.map((f) => (
                <Link
                  key={f.title}
                  href={`/converter?cat=${f.title.toLowerCase()}`}
                  className={`glass rounded-2xl p-4 border ${f.border} bg-gradient-to-br ${f.color} hover:scale-[1.03] hover:shadow-lg hover:shadow-brand-500/10 transition-all duration-300 group`}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{f.icon}</div>
                  <div className="font-bold text-white text-sm mb-1">{f.title}</div>
                  <div className="text-xs text-white/50">{f.desc}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <div className="glass-strong rounded-3xl p-10 border border-brand-500/20 max-w-2xl mx-auto">
              <div className="text-4xl mb-4">⚡</div>
              <h2 className="text-2xl font-bold text-white mb-2">Ready to convert?</h2>
              <p className="text-white/50 text-sm mb-6">No ads. No sign-up. Just instant, accurate conversions.</p>
              <Link
                href="/converter"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gradient text-white font-semibold rounded-xl shadow-lg hover:shadow-brand-500/40 hover:scale-105 transition-all duration-300"
              >
                Open Converter
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
