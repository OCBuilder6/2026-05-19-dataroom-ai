"use client";

import { useState } from "react";
import Link from "next/link";

const stages = [
  "Pre-Seed (idea/MVP)",
  "Seed ($500K-$3M)",
  "Series A ($3M-$15M)",
  "Series B ($15M-$50M)",
  "Series C+",
];

const sectors = [
  "B2B SaaS",
  "Consumer",
  "Fintech",
  "HealthTech",
  "Deep Tech / AI",
  "Marketplace",
  "E-commerce",
  "Climate / Cleantech",
  "Other",
];

const commonDocs = [
  "Pitch deck",
  "Financial model (3-year)",
  "Cap table",
  "Executive summary / one-pager",
  "Customer contracts / LOIs",
  "IP assignments",
  "Board minutes",
  "Incorporation documents",
  "Team bios / org chart",
  "Product demo / screenshots",
  "Technical architecture doc",
  "Legal agreements (NDAs, etc.)",
  "Previous investor updates",
  "Market research / TAM analysis",
  "Competitive landscape",
  "Go-to-market strategy",
  "Customer testimonials / case studies",
];

interface AnalysisResult {
  readinessScore: number;
  readinessLabel: string;
  summary: string;
  criticalMissing: Array<{ document: string; why: string; priority: string }>;
  recommendedMissing: Array<{ document: string; why: string; priority: string }>;
  presentDocuments: Array<{ document: string; status: string; note: string }>;
  topActions: string[];
  estimatedTimeToClose: string;
  vcPerspective: string;
}

export default function AuditPage() {
  const [stage, setStage] = useState("");
  const [sector, setSector] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const toggleDoc = (doc: string) => {
    setSelectedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const handleAnalyze = async () => {
    if (!stage || !sector || !description) {
      setError("Please fill in stage, sector, and company description.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage,
          sector,
          description,
          documents: selectedDocs.join(", "),
        }),
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-violet-600";
    if (score >= 40) return "text-amber-600";
    return "text-red-500";
  };

  const scoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-50 border-emerald-200";
    if (score >= 60) return "bg-violet-50 border-violet-200";
    if (score >= 40) return "bg-amber-50 border-amber-200";
    return "bg-red-50 border-red-200";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">D</span>
            </div>
            <span className="font-semibold text-slate-900 text-lg">DataRoom AI</span>
          </Link>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
            ← Back to home
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Data Room Readiness Audit
          </h1>
          <p className="text-lg text-slate-500">
            Tell us about your raise and what you have. Our AI will identify every gap investors will find — before they do.
          </p>
        </div>

        {!result ? (
          <div className="space-y-8">
            {/* Stage */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Fundraising Stage <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {stages.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStage(s)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      stage === s
                        ? "bg-violet-600 text-white border-violet-600"
                        : "bg-white text-slate-600 border-slate-200 hover:border-violet-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Sector */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Sector <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {sectors.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSector(s)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                      sector === s
                        ? "bg-violet-600 text-white border-violet-600"
                        : "bg-white text-slate-600 border-slate-200 hover:border-violet-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                What does your company do? <span className="text-red-400">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. We're a B2B SaaS platform that helps mid-market logistics companies reduce freight costs using AI. $1.2M ARR, 40 customers, 3-year-old company."
                rows={4}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent resize-none text-sm leading-relaxed"
              />
            </div>

            {/* Documents */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                What documents do you currently have?
              </label>
              <p className="text-sm text-slate-400 mb-4">
                Select everything that exists in some form (even if it needs polish).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {commonDocs.map((doc) => (
                  <button
                    key={doc}
                    onClick={() => toggleDoc(doc)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-all ${
                      selectedDocs.includes(doc)
                        ? "bg-violet-50 border-violet-300 text-violet-800"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center text-xs ${
                        selectedDocs.includes(doc)
                          ? "bg-violet-600 border-violet-600 text-white"
                          : "border-slate-300"
                      }`}
                    >
                      {selectedDocs.includes(doc) ? "✓" : ""}
                    </span>
                    {doc}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full bg-violet-600 text-white font-semibold py-4 rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Analyzing your data room…
                </span>
              ) : (
                "Analyze my data room →"
              )}
            </button>
          </div>
        ) : (
          /* Results */
          <div className="space-y-8">
            {/* Score */}
            <div className={`rounded-2xl border p-8 ${scoreBg(result.readinessScore)}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Readiness Score
                  </p>
                  <div className={`text-7xl font-bold ${scoreColor(result.readinessScore)}`}>
                    {result.readinessScore}
                    <span className="text-3xl">/100</span>
                  </div>
                  <div
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
                      result.readinessScore >= 80
                        ? "bg-emerald-100 text-emerald-700"
                        : result.readinessScore >= 60
                        ? "bg-violet-100 text-violet-700"
                        : result.readinessScore >= 40
                        ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {result.readinessLabel}
                  </div>
                </div>
                <div className="text-4xl">
                  {result.readinessScore >= 80
                    ? "🟢"
                    : result.readinessScore >= 60
                    ? "🟣"
                    : result.readinessScore >= 40
                    ? "🟡"
                    : "🔴"}
                </div>
              </div>
              <p className="mt-4 text-slate-700 leading-relaxed">{result.summary}</p>
            </div>

            {/* VC Perspective */}
            <div className="bg-slate-900 rounded-2xl p-6">
              <p className="text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
                💡 VC Perspective
              </p>
              <p className="text-white leading-relaxed">{result.vcPerspective}</p>
            </div>

            {/* Top Actions */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Your top 3 next actions</h3>
              <div className="space-y-3">
                {result.topActions.map((action, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 bg-violet-50 rounded-xl border border-violet-100"
                  >
                    <span className="w-7 h-7 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-slate-700 text-sm leading-relaxed">{action}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Missing */}
            {result.criticalMissing.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="text-red-500">⚠</span> Critical gaps (investors will ask)
                </h3>
                <div className="space-y-3">
                  {result.criticalMissing.map((item) => (
                    <div
                      key={item.document}
                      className="p-4 border border-red-100 rounded-xl bg-red-50"
                    >
                      <p className="font-semibold text-slate-900 text-sm mb-1">{item.document}</p>
                      <p className="text-slate-500 text-sm">{item.why}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Missing */}
            {result.recommendedMissing.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="text-amber-500">○</span> Recommended additions
                </h3>
                <div className="space-y-3">
                  {result.recommendedMissing.map((item) => (
                    <div
                      key={item.document}
                      className="p-4 border border-amber-100 rounded-xl bg-amber-50"
                    >
                      <p className="font-semibold text-slate-900 text-sm mb-1">{item.document}</p>
                      <p className="text-slate-500 text-sm">{item.why}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Present Documents */}
            {result.presentDocuments.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="text-emerald-500">✓</span> What you have
                </h3>
                <div className="space-y-2">
                  {result.presentDocuments.map((item) => (
                    <div
                      key={item.document}
                      className="p-4 border border-emerald-100 rounded-xl bg-emerald-50 flex items-start gap-3"
                    >
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">{item.document}</p>
                        {item.note && (
                          <p className="text-slate-500 text-sm mt-0.5">{item.note}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="bg-slate-50 rounded-2xl p-6 flex items-center gap-4">
              <div className="text-3xl">⏱</div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                  Estimated time to close
                </p>
                <p className="text-lg font-bold text-slate-900">{result.estimatedTimeToClose}</p>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-violet-600 rounded-2xl p-8 text-center text-white">
              <h3 className="text-xl font-bold mb-2">Ready to close the gaps?</h3>
              <p className="text-violet-200 mb-6 text-sm">
                DataRoom AI can help you generate the missing documents and organize everything for investors.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="bg-white text-violet-600 font-semibold px-6 py-3 rounded-xl hover:bg-violet-50 transition-colors">
                  Start free trial
                </button>
                <button
                  onClick={() => {
                    setResult(null);
                    setSelectedDocs([]);
                    setStage("");
                    setSector("");
                    setDescription("");
                  }}
                  className="text-violet-200 font-medium px-6 py-3 rounded-xl border border-violet-400 hover:bg-violet-700 transition-colors"
                >
                  Run another audit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
