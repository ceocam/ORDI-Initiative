import React, { useState, useMemo } from 'react';
import {
  FileText,
  Zap,
  DollarSign,
  Calendar,
  ChevronRight,
  Check,
  ArrowRight,
  Code,
  Brain,
  Search,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

const RegulatoryInfrastructure: React.FC = () => {
  const [activeSection, setActiveSection] = useState<number>(0);

  const sections = [
    { id: 0, title: 'Architecture', icon: Code },
    { id: 1, title: 'Burden Analysis Demo', icon: Zap },
    { id: 2, title: 'Cost & Timeline', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-xl md:text-2xl font-bold">
                Open Regulatory Data Infrastructure
              </h1>
              <p className="text-xs md:text-sm text-gray-300/80">
                Conceptual demo of a USLM-based regulatory data layer, burden diagnostics,
                and a phased, open, multi-state implementation model.
              </p>
            </div>
            <a
              href="https://github.com/your-org-or-user/your-repo" // optional: update or remove
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-2 text-xs text-blue-300 hover:text-white"
            >
              <FileText size={14} />
              View concept code
            </a>
          </div>
          <div className="flex gap-2 overflow-x-auto mt-4 pb-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap text-sm transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300'
                  }`}
                >
                  <Icon size={16} />
                  <span>{section.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {activeSection === 0 && <ArchitectureViz />}
        {activeSection === 1 && <BeforeAfterDemo />}
        {activeSection === 2 && <CostTimeline />}
      </div>
    </div>
  );
};

/* 1. Architecture */
const ArchitectureViz: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  const layers = [
    {
      id: 'intake',
      title: 'Universal Intake Layer',
      description: 'Ingests statutes, administrative codes, and policy artifacts in any digital format.',
      examples: ['HTML/PDF statutes', 'Administrative code exports', 'Policy manuals and guidance'],
      color: 'from-red-500 to-orange-500',
      tag: 'Unstructured → Parsed',
    },
    {
      id: 'canonical',
      title: 'USLM-Based Canonical Model',
      description:
        'Normalizes content into a common envelope structure while preserving each state’s voice and authority.',
      examples: ['USLM-style hierarchies', 'Definitional databases', 'Cross-reference graphs'],
      color: 'from-blue-500 to-cyan-500',
      tag: 'Structured & Comparable',
    },
    {
      id: 'analysis',
      title: 'Burden & Conflict Analysis Layer',
      description:
        'Applies burden taxonomies, conflict checks, and rewrite proposals grounded in citations.',
      examples: [
        'Reporting & procedural burdens',
        'Conflicts and gaps vs. statute',
        'Plain-language rewrites with deltas',
      ],
      color: 'from-purple-500 to-pink-500',
      tag: 'AI + Human-in-the-loop',
    },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold">Architecture: Common Envelope Approach</h2>
        <p className="text-gray-200 max-w-3xl text-sm md:text-base">
          A shared, USLM-inspired envelope makes each state’s statutory and regulatory corpus
          machine-readable and comparable, without forcing states into a single substantive model.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {layers.map((layer, idx) => (
          <div key={layer.id} className="relative">
            <button
              onClick={() => setActiveLayer((prev) => (prev === layer.id ? null : layer.id))}
              className={`w-full p-6 rounded-2xl border border-white/10 text-left transition-all duration-300 bg-white/5 hover:bg-white/10 ${
                activeLayer === layer.id
                  ? 'bg-gradient-to-br shadow-2xl border-white/20 ' + layer.color
                  : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-5xl font-extrabold text-white/15">{idx + 1}</div>
                <span className="px-2 py-1 rounded-full text-[11px] uppercase tracking-wide bg-black/40 border border-white/10">
                  {layer.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">{layer.title}</h3>
              <p className="text-sm text-gray-200">{layer.description}</p>
            </button>

            {activeLayer === layer.id && (
              <div className="mt-3 p-4 bg-black/50 rounded-xl border border-white/10">
                <h4 className="font-semibold mb-2 text-sm">What this enables:</h4>
                <ul className="space-y-1">
                  {layer.examples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs md:text-sm">
                      <Check size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {idx < layers.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2">
                <ChevronRight className="text-gray-400" size={22} />
              </div>
            )}
          </div>
        ))}
      </div>

      <section className="bg-gradient-to-r from-blue-600/20 to-purple-600/25 border border-blue-500/30 rounded-2xl p-6 md:p-8">
        <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
          <Zap className="text-yellow-300" />
          Why this architecture matters
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-100">
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-400 mt-0.5" size={18} />
              <div>
                <p className="font-semibold">State-centered and non-proprietary</p>
                <p className="text-gray-300">
                  Content remains under state control; the envelope is open-standard and portable.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-400 mt-0.5" size={18} />
              <div>
                <p className="font-semibold">Shared infrastructure, reusable across tools</p>
                <p className="text-gray-300">
                  Once normalized, the same corpus can support burden diagnostics, rewrite support,
                  rulemaking tools, and cross-state comparisons.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-400 mt-0.5" size={18} />
              <div>
                <p className="font-semibold">AI-ready but not AI-dependent</p>
                <p className="text-gray-300">
                  The structured layer provides value via search and analytics alone; AI adds
                  burden detection, rewrite proposals, and semantic insight.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="text-emerald-400 mt-0.5" size={18} />
              <div>
                <p className="font-semibold">Grounded, reviewable reasoning</p>
                <p className="text-gray-300">
                  Findings are tied to citations and definitional networks, supporting review by
                  counsel, policy staff, and auditors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* 2. Burden analysis demo */
const BeforeAfterDemo: React.FC = () => {
  const [showAfter, setShowAfter] = useState<boolean>(false);

  const beforeText =
    '§ 123.45 Application Requirements. (a) Any person, firm, corporation, or other legal entity desiring to obtain a permit pursuant to the provisions of this chapter shall submit to the Department a completed application on forms prescribed by the Commissioner, which application shall be accompanied by: (1) three copies of a site plan prepared by a licensed professional engineer showing the location of all existing and proposed structures, utilities, drainage facilities, and parking areas; (2) a notarized affidavit from the property owner consenting to the proposed use; (3) evidence of compliance with all applicable zoning ordinances and building codes; (4) proof of liability insurance in amounts not less than one million dollars per occurrence; and (5) such other information as the Commissioner may reasonably require to evaluate the application.';

  const simplified =
    'To get a permit, you must submit:\n\n' +
    '1. A completed application form\n' +
    '2. One site plan from a licensed engineer showing structures, utilities, drainage, and parking\n' +
    '3. Written consent from the property owner\n' +
    '4. Proof you meet zoning and building code requirements\n' +
    '5. Proof of $1 million liability insurance\n\n' +
    'The Commissioner may request additional information if needed to review your application.';

  const burdens = [
    { type: 'Reporting', text: 'Multiple document and copy requirements', severity: 'medium' as const },
    { type: 'Signature', text: 'Notarized affidavit requirement', severity: 'high' as const },
    { type: 'Approval', text: 'Broad discretionary authority for additional information', severity: 'medium' as const },
    { type: 'Cost', text: '$1M liability insurance requirement', severity: 'medium' as const },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold">Burden Identification & Rewrite Example</h2>
        <p className="text-gray-200 max-w-3xl text-sm md:text-base">
          This panel illustrates how a structured, citation-backed workflow could surface procedural
          burdens, suggest plain-language rewrites, and support reviewers without replacing their judgment.
        </p>
      </header>

      <div className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
              <FileText size={18} />
              Sample statutory provision
            </h3>
            <p className="text-xs md:text-sm text-gray-300">
              Click &quot;Analyze text&quot; to view a simplified draft and surfaced burdens.
            </p>
          </div>
          <button
            onClick={() => setShowAfter((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-sm font-medium transition-colors"
          >
            {showAfter ? 'Show original text' : 'Analyze text'}
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="bg-black/50 rounded-xl p-4 font-mono text-xs md:text-sm whitespace-pre-wrap max-h-72 overflow-auto">
          {showAfter ? simplified : beforeText}
        </div>

        {!showAfter && (
          <div className="grid grid-cols-2 gap-4 text-center mt-2">
            <div className="bg-red-500/20 rounded-lg p-3 border border-red-500/30">
              <div className="text-2xl md:text-3xl font-bold text-red-300">22.3</div>
              <div className="text-xs md:text-sm text-gray-200">Approx. reading grade level</div>
            </div>
            <div className="bg-orange-500/20 rounded-lg p-3 border border-orange-500/30">
              <div className="text-2xl md:text-3xl font-bold text-orange-300">4</div>
              <div className="text-xs md:text-sm text-gray-200">Key procedural burdens</div>
            </div>
          </div>
        )}

        {showAfter && (
          <div className="space-y-6 mt-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-green-500/20 rounded-lg p-3 border border-green-500/30">
                <div className="text-2xl md:text-3xl font-bold text-green-300">~8th grade</div>
                <div className="text-xs md:text-sm text-gray-200">Target reading level</div>
              </div>
              <div className="bg-blue-500/20 rounded-lg p-3 border border-blue-500/30">
                <div className="text-2xl md:text-3xl font-bold text-blue-300">Same intent</div>
                <div className="text-xs md:text-sm text-gray-200">Preserves core requirements</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2 text-sm md:text-base">
                <AlertCircle size={18} className="text-yellow-300" />
                Identified burdens (for reviewer confirmation)
              </h4>
              {burdens.map((burden, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-black/40 rounded-lg p-3 text-xs md:text-sm"
                >
                  <span
                    className={`px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-wide ${
                      burden.severity === 'high'
                        ? 'bg-red-500/30 text-red-200'
                        : 'bg-yellow-500/25 text-yellow-100'
                    }`}
                  >
                    {burden.type}
                  </span>
                  <p className="flex-1">{burden.text}</p>
                </div>
              ))}
              <p className="text-[11px] text-gray-400">
                In practice, each finding would be citation-backed and logged in a reviewer interface,
                allowing attorneys, policy staff, and auditors to confirm, refine, or dismiss suggested burdens.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-green-600/25 to-emerald-600/30 border border-green-500/35 rounded-xl p-4">
                <Brain className="text-emerald-300 mb-2" size={24} />
                <h5 className="font-semibold text-sm mb-1">Structured burden taxonomy</h5>
                <p className="text-xs text-gray-200">
                  Burden types (e.g., reporting, approvals, signatures) provide a consistent lens for
                  measuring and comparing procedures across programs and states.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-600/25 to-cyan-600/30 border border-blue-500/35 rounded-xl p-4">
                <Search className="text-cyan-300 mb-2" size={24} />
                <h5 className="font-semibold text-sm mb-1">Citation-first design</h5>
                <p className="text-xs text-gray-200">
                  Every suggestion is grounded in source text and cross-references, making it auditable and
                  suitable for legal and policy review.
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-600/25 to-pink-600/30 border border-purple-500/35 rounded-xl p-4">
                <Zap className="text-purple-300 mb-2" size={24} />
                <h5 className="font-semibold text-sm mb-1">Human-in-the-loop workflow</h5>
                <p className="text-xs text-gray-200">
                  The system proposes; reviewers decide. Feedback improves future recommendations while
                  respecting statutory intent and political judgment.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* 3. Cost & timeline (replaces ROI calculator & ecosystem) */
const CostTimeline: React.FC = () => {
  const [additionalStates, setAdditionalStates] = useState<number>(3);

  const firstStateMin = 450_000;
  const firstStateMax = 850_000;
  const perStateMin = 40_000;
  const perStateMax = 100_000;

  const totals = useMemo(() => {
    return {
      min: firstStateMin + additionalStates * perStateMin,
      max: firstStateMax + additionalStates * perStateMax,
    };
  }, [additionalStates]);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold">Cost & Timeline Overview</h2>
        <p className="text-gray-200 max-w-3xl text-sm md:text-base">
          These ranges reflect a co-development model: the first state builds the core platform and
          envelope, while additional states benefit from shared infrastructure and lower marginal costs.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Cost model */}
        <section className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-blue-100/80">
                  First-state platform build
                </p>
                <p className="text-3xl font-bold">
                  ${firstStateMin / 1000}k–${firstStateMax / 1000}k
                </p>
              </div>
              <Calendar size={32} className="text-blue-100/80" />
            </div>
            <p className="text-sm text-blue-50/90 mb-4">
              3 phases over approximately 30–40 weeks, including ingestion, envelope modeling,
              burden diagnostics, rewrite support, and reviewer tooling.
            </p>
            <ul className="text-xs md:text-sm space-y-1 text-blue-50/90">
              <li>• Phase 1 (8–12 weeks): ingestion, USLM envelope, early heuristics</li>
              <li>• Phase 2 (12–20 weeks): burden scanner & rewrite prototype</li>
              <li>• Phase 3 (10–14 weeks): workflow integration & pilot deployment</li>
            </ul>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="font-semibold text-sm md:text-base flex items-center gap-2">
              <DollarSign size={18} className="text-emerald-300" />
              Additional states (illustrative)
            </h3>
            <p className="text-xs md:text-sm text-gray-300">
              Adjust the slider to see an approximate range assuming {perStateMin / 1000}k–
              {perStateMax / 1000}k per additional state, reflecting reuse of the shared envelope
              and tooling.
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs md:text-sm">
                <span className="text-gray-300">Number of additional states</span>
                <span className="font-semibold text-white">{additionalStates}</span>
              </div>
              <input
                type="range"
                min={0}
                max={10}
                value={additionalStates}
                onChange={(e) => setAdditionalStates(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-2 text-xs md:text-sm">
              <div className="bg-emerald-500/15 border border-emerald-400/40 rounded-xl p-3">
                <p className="text-gray-200 mb-1">Approx. total investment</p>
                <p className="text-lg md:text-xl font-bold text-emerald-200">
                  ${Math.round(totals.min / 1000)}k–${Math.round(totals.max / 1000)}k
                </p>
              </div>
              <div className="bg-blue-500/15 border border-blue-400/40 rounded-xl p-3">
                <p className="text-gray-200 mb-1">Timeline signal</p>
                <p className="text-lg md:text-xl font-bold text-blue-200">
                  30–40 weeks + 4–8 weeks/state
                </p>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 mt-2">
              All figures are indicative only and would be refined through scoping with RAF and
              participating states. The key idea is that additional states benefit from existing
              ingestion templates, burden taxonomies, and tooling.
            </p>
          </div>
        </section>

        {/* Phase view / narrative */}
        <section className="space-y-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="font-semibold text-sm md:text-base flex items-center gap-2">
              <Calendar size={18} className="text-yellow-300" />
              Phased implementation roadmap
            </h3>
            <div className="space-y-3 text-xs md:text-sm">
              <PhaseCard
                label="Phase 1 — Foundation"
                timing="8–12 weeks"
                summary="Corpus ingestion, USLM envelope, metadata and hierarchy modeling, early burden heuristics."
              />
              <PhaseCard
                label="Phase 2 — Burden Scanner & Rewrite Prototype"
                timing="12–20 weeks"
                summary="Semantic burden detection, conflict and gap analysis, plain-language rewrite suggestions, and citation wiring."
              />
              <PhaseCard
                label="Phase 3 — Workflow Integration & Pilot"
                timing="10–14 weeks"
                summary="Reviewer interface, SME-guided refinement, evaluation in live workflows, and preparation for additional states."
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900/60 via-slate-900/70 to-slate-900/80 border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-semibold text-sm md:text-base flex items-center gap-2">
              <Brain size={18} className="text-purple-300" />
              Role of DC Smith Advisory in a co-development model
            </h3>
            <ul className="text-xs md:text-sm text-gray-200 space-y-2">
              <li>
                <span className="font-semibold">Burden logic and taxonomies:</span> defining burden
                categories, conflict patterns, and evaluation criteria that reflect real-world
                compliance and audit practice.
              </li>
              <li>
                <span className="font-semibold">Workflow and review design:</span> shaping how tools
                connect to statutory review cycles, program operations, and public-facing workflows.
              </li>
              <li>
                <span className="font-semibold">Validation and interpretability:</span> helping
                ensure outputs are citation-backed, reviewable, and compatible with legal and policy
                norms.
              </li>
              <li>
                <span className="font-semibold">Open architecture stewardship:</span> supporting RAF
                and technical partners in maintaining open, reusable schemas and envelope formats
                that states and vendors can adopt without lock-in.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

interface PhaseCardProps {
  label: string;
  timing: string;
  summary: string;
}

const PhaseCard: React.FC<PhaseCardProps> = ({ label, timing, summary }) => (
  <div className="flex items-start gap-3 bg-black/40 rounded-xl p-3 border border-white/10">
    <div className="mt-0.5">
      <div className="w-6 h-6 rounded-full bg-blue-500/30 border border-blue-300/60 flex items-center justify-center text-[11px] font-semibold">
        <Calendar size={12} />
      </div>
    </div>
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold">{label}</p>
        <span className="text-[11px] text-gray-300 bg-white/10 rounded-full px-2 py-0.5">
          {timing}
        </span>
      </div>
      <p className="text-xs text-gray-200">{summary}</p>
    </div>
  </div>
);

export default RegulatoryInfrastructure;
