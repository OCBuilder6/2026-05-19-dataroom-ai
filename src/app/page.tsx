import Link from "next/link";

const features = [
  {
    icon: "🔍",
    title: "Instant Document Audit",
    description:
      "Upload your existing files or describe what you have. Our AI maps every document to what investors actually expect to see at your stage.",
  },
  {
    icon: "⚡",
    title: "Gap Analysis in Seconds",
    description:
      "Know exactly what's missing — cap table, financial model, board minutes, IP assignments — before an investor asks and kills momentum.",
  },
  {
    icon: "✍️",
    title: "AI Document Drafts",
    description:
      "No financials? No problem. DataRoom AI drafts a 3-year model, executive summary, or one-pager from your answers to a 5-minute questionnaire.",
  },
  {
    icon: "📁",
    title: "Organized Folder Structure",
    description:
      "Your data room is automatically organized using the folder structure top-tier VCs actually prefer — no more \"misc\" folders and confused investors.",
  },
  {
    icon: "🔒",
    title: "Permission-Controlled Sharing",
    description:
      "Share with individual investors, set view-only access, watermark documents, and revoke access with one click. Full audit trail included.",
  },
  {
    icon: "📊",
    title: "Investor Engagement Analytics",
    description:
      "See who viewed which documents, how long they spent on your financials, and which sections they revisited — so you follow up at the perfect moment.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about your raise",
    description:
      "Enter your stage (pre-seed through Series B+), sector, and what documents you already have. Takes about 3 minutes.",
  },
  {
    number: "02",
    title: "Get your personalized checklist",
    description:
      "Receive a prioritized list of every document investors will request, ranked by importance and flagged by what you're missing.",
  },
  {
    number: "03",
    title: "Fill the gaps with AI",
    description:
      "For documents you don't have, DataRoom AI generates a first draft. Upload and iterate in minutes, not weeks.",
  },
  {
    number: "04",
    title: "Share with confidence",
    description:
      "Send your investor link. Track views in real-time. Know who's serious before you get on the call.",
  },
];

const testimonials = [
  {
    quote:
      "We closed our Series A in 6 weeks. Our lead investor said our data room was the most organized they'd seen in 200+ deals.",
    author: "Sarah Chen",
    role: "CEO, Meridian Health",
    raise: "$12M Series A",
  },
  {
    quote:
      "I wasted 3 months preparing a data room for our last raise. DataRoom AI cut that to 4 days. I wish I had this for our seed.",
    author: "Marcus Webb",
    role: "Founder, Stackline",
    raise: "$4.5M Seed",
  },
  {
    quote:
      "The gap analysis alone saved us from embarrassment. I had no idea our IP assignment agreements were missing until DataRoom flagged it.",
    author: "Priya Nair",
    role: "CTO & Co-founder, Arion",
    raise: "$22M Series B",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$79",
    period: "/month",
    description: "For pre-seed and seed founders preparing their first raise.",
    features: [
      "1 active data room",
      "AI document checklist",
      "Gap analysis report",
      "Up to 3 AI document drafts",
      "5 investor link shares",
      "Basic view analytics",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$249",
    period: "/month",
    description: "For active fundraisers running a structured process.",
    features: [
      "Unlimited data rooms",
      "Full AI draft generation",
      "Unlimited investor shares",
      "Advanced engagement analytics",
      "Watermarking & access control",
      "Priority support",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Fund",
    price: "$799",
    period: "/month",
    description: "For VC firms and accelerators supporting portfolio companies.",
    features: [
      "Everything in Pro",
      "Unlimited portfolio companies",
      "Portfolio-wide analytics",
      "White-label sharing links",
      "Dedicated customer success",
      "API access",
      "SOC 2 Type II",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">D</span>
            </div>
            <span className="font-semibold text-slate-900 text-lg">DataRoom AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600 hidden md:block">Sign in</span>
            <Link
              href="/audit"
              className="bg-violet-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-violet-700 transition-colors"
            >
              Audit my data room
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
            Trusted by 2,400+ founders raising $50M+
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            Your investor data room,
            <br />
            <span className="text-violet-600">ready in hours — not weeks.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            DataRoom AI audits your documents, identifies every gap investors will find, and generates missing
            materials with AI — so you close faster with less chaos.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/audit"
              className="w-full sm:w-auto bg-violet-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-violet-700 transition-colors text-lg shadow-lg shadow-violet-200"
            >
              Audit my data room →
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto text-slate-600 font-medium px-8 py-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors text-lg"
            >
              See how it works
            </a>
          </div>
          <p className="text-sm text-slate-400 mt-5">Free for 14 days · No credit card required · GDPR compliant</p>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="py-10 border-y border-slate-100 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm text-slate-400 font-medium uppercase tracking-wider mb-6">
            Founders from these companies have used DataRoom AI
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {["Dropzone", "Aether Labs", "Patchwork", "Nimbus Finance", "Quill AI", "Rootwork"].map((name) => (
              <span key={name} className="text-slate-400 font-semibold text-lg tracking-tight">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Everything your data room needs to close deals
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              From first audit to final close — DataRoom AI handles the preparation work so you can focus on
              investor conversations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl border border-slate-100 hover:border-violet-100 hover:bg-violet-50/30 transition-all group"
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">From scattered files to investor-ready</h2>
            <p className="text-xl text-slate-500">Four steps. Most founders finish in an afternoon.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="bg-white rounded-2xl p-8 border border-slate-100">
                <div className="text-5xl font-bold text-violet-100 mb-4">{step.number}</div>
                <h3 className="font-semibold text-slate-900 text-xl mb-3">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Founders who closed faster</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.author} className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-violet-400 text-3xl mb-4">"</div>
                <p className="text-slate-700 leading-relaxed mb-6 text-sm">{t.quote}</p>
                <div>
                  <p className="font-semibold text-slate-900">{t.author}</p>
                  <p className="text-slate-500 text-sm">{t.role}</p>
                  <span className="inline-block mt-2 text-xs font-medium bg-violet-100 text-violet-700 px-2.5 py-1 rounded-full">
                    {t.raise}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-slate-500">
              Less than one hour of lawyer time. Worth every dollar.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlighted
                    ? "bg-violet-600 text-white shadow-2xl shadow-violet-200 scale-105"
                    : "bg-white border border-slate-100"
                }`}
              >
                {plan.highlighted && (
                  <div className="text-violet-200 text-xs font-semibold uppercase tracking-wider mb-4">
                    Most Popular
                  </div>
                )}
                <h3
                  className={`text-xl font-bold mb-1 ${
                    plan.highlighted ? "text-white" : "text-slate-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-6 ${
                    plan.highlighted ? "text-violet-200" : "text-slate-500"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span
                    className={`text-4xl font-bold ${
                      plan.highlighted ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-violet-200" : "text-slate-500"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span
                        className={`text-base ${
                          plan.highlighted ? "text-violet-200" : "text-violet-500"
                        }`}
                      >
                        ✓
                      </span>
                      <span className={plan.highlighted ? "text-violet-100" : "text-slate-600"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/audit"
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlighted
                      ? "bg-white text-violet-600 hover:bg-violet-50"
                      : "bg-violet-600 text-white hover:bg-violet-700"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Your next investor meeting is closer than you think.
          </h2>
          <p className="text-xl text-slate-500 mb-10">
            Stop spending weeks organizing spreadsheets and chasing documents. Let AI do the prep work.
          </p>
          <Link
            href="/audit"
            className="inline-block bg-violet-600 text-white font-semibold px-10 py-5 rounded-xl hover:bg-violet-700 transition-colors text-lg shadow-xl shadow-violet-200"
          >
            Audit my data room for free →
          </Link>
          <p className="text-sm text-slate-400 mt-5">14-day free trial · No credit card · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-bold">D</span>
            </div>
            <span className="font-semibold text-slate-900">DataRoom AI</span>
          </div>
          <p className="text-sm text-slate-400">
            © 2026 DataRoom AI. Built for founders who move fast.
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
