import React, { useState, useMemo } from 'react';
import { 
  FileText, Zap, DollarSign, Calendar, Network, 
  ChevronRight, Check, ArrowRight, TrendingDown, Users,
  Building2, Code, Brain, Search, AlertCircle, CheckCircle2
} from 'lucide-react';

const RegulatoryInfrastructure = () => {
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    { id: 0, title: "Common Envelope Architecture", icon: Code },
    { id: 1, title: "Before/After Demo", icon: Zap },
    { id: 2, title: "Cost/ROI Calculator", icon: DollarSign },
    { id: 3, title: "Implementation Timeline", icon: Calendar },
    { id: 4, title: "Ecosystem Growth", icon: Network }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-xl font-bold mb-4">Open Regulatory Data Infrastructure</h1>
          <div className="flex gap-2 overflow-x-auto">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    activeSection === section.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm">{section.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeSection === 0 && <ArchitectureViz />}
        {activeSection === 1 && <BeforeAfterDemo />}
        {activeSection === 2 && <CostCalculator />}
        {activeSection === 3 && <TimelineViz />}
        {activeSection === 4 && <EcosystemViz />}
      </div>
    </div>
  );
};

// 1. Common Envelope Architecture
const ArchitectureViz = () => {
  const [activeLayer, setActiveLayer] = useState(null);

  const layers = [
    {
      id: 'intake',
      title: 'Universal Intake Layer',
      description: 'Handles diverse state formats: PDF, HTML, XML',
      examples: ['California PDF docs', 'Texas HTML', 'NY Proprietary XML'],
      color: 'from-red-500 to-orange-500'
    },
    {
      id: 'canonical',
      title: 'Canonical Data Model (USLM)',
      description: 'Standardized structure preserving state sovereignty',
      examples: ['Hierarchies', 'Metadata', 'Cross-references', 'Definitions'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'analysis',
      title: 'AI Analysis Engine',
      description: 'Advanced diagnostic capabilities',
      examples: ['Burden Detection', 'Conflict ID', 'Comparison', 'Simplification'],
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">The Common Envelope Approach</h2>
        <p className="text-gray-300 text-lg">Click each layer to explore how we transform unstructured regulatory text into analyzable data</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {layers.map((layer, idx) => (
          <div key={layer.id} className="relative">
            <button
              onClick={() => setActiveLayer(activeLayer === layer.id ? null : layer.id)}
              className={`w-full p-6 rounded-xl transition-all duration-300 ${
                activeLayer === layer.id
                  ? `bg-gradient-to-br ${layer.color} scale-105 shadow-2xl`
                  : 'bg-white/5 hover:bg-white/10 hover:scale-102'
              }`}
            >
              <div className="text-6xl font-bold text-white/20 mb-2">{idx + 1}</div>
              <h3 className="text-xl font-bold mb-2">{layer.title}</h3>
              <p className="text-sm text-gray-300">{layer.description}</p>
            </button>

            {activeLayer === layer.id && (
              <div className="mt-4 p-4 bg-black/40 rounded-lg border border-white/10">
                <h4 className="font-semibold mb-2">Capabilities:</h4>
                <ul className="space-y-1">
                  {layer.examples.map((ex, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check size={14} className="text-green-400" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {idx < layers.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                <ChevronRight className="text-gray-500" size={24} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-xl p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Zap className="text-yellow-400" />
          Why This Matters
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={20} className="text-green-400 mt-0.5" />
              <div>
                <p className="font-semibold">Preserves State Sovereignty</p>
                <p className="text-sm text-gray-300">Content stays under state control</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={20} className="text-green-400 mt-0.5" />
              <div>
                <p className="font-semibold">Federal Interoperability</p>
                <p className="text-sm text-gray-300">Built on proven USLM standard</p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={20} className="text-green-400 mt-0.5" />
              <div>
                <p className="font-semibold">AI-Ready Infrastructure</p>
                <p className="text-sm text-gray-300">Enables capabilities impossible today</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={20} className="text-green-400 mt-0.5" />
              <div>
                <p className="font-semibold">Open Standard</p>
                <p className="text-sm text-gray-300">No vendor lock-in</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2. Before/After Analysis Demo
const BeforeAfterDemo = () => {
  const [showAfter, setShowAfter] = useState(false);

  const beforeText = `§ 123.45 Application Requirements. (a) Any person, firm, corporation, or other legal entity desiring to obtain a permit pursuant to the provisions of this chapter shall submit to the Department a completed application on forms prescribed by the Commissioner, which application shall be accompanied by: (1) three copies of a site plan prepared by a licensed professional engineer showing the location of all existing and proposed structures, utilities, drainage facilities, and parking areas; (2) a notarized affidavit from the property owner consenting to the proposed use; (3) evidence of compliance with all applicable zoning ordinances and building codes; (4) proof of liability insurance in amounts not less than one million dollars per occurrence; and (5) such other information as the Commissioner may reasonably require to evaluate the application.`;

  const afterAnalysis = {
    burdens: [
      { type: 'Reporting', text: 'Requires 3 copies of site plan', severity: 'medium' },
      { type: 'Signature', text: 'Notarized affidavit requirement', severity: 'high' },
      { type: 'Approval', text: 'Commissioner discretionary authority', severity: 'medium' },
      { type: 'Fee/Insurance', text: '$1M liability insurance', severity: 'medium' }
    ],
    readability: {
      before: 22.3,
      after: 8.5
    },
    simplified: `To get a permit, you must submit:\n\n1. A completed application form\n2. One site plan from a licensed engineer showing structures, utilities, drainage, and parking\n3. Written consent from the property owner\n4. Proof you meet zoning and building code requirements\n5. Proof of $1 million liability insurance\n\nThe Commissioner may request additional information if needed to review your application.`,
    crossRefs: 3,
    conflicts: 0
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">AI Analysis in Action</h2>
        <p className="text-gray-300 text-lg">See how the system transforms complex regulatory text</p>
      </div>

      <div className="bg-white/5 rounded-xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Sample Regulation</h3>
          <button
            onClick={() => setShowAfter(!showAfter)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
          >
            {showAfter ? 'Show Original' : 'Analyze Text'}
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="bg-black/40 rounded-lg p-4 mb-4 font-mono text-sm">
          {showAfter ? afterAnalysis.simplified : beforeText}
        </div>

        {!showAfter && (
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-red-500/20 rounded-lg p-3 border border-red-500/30">
              <div className="text-3xl font-bold text-red-400">22.3</div>
              <div className="text-sm text-gray-300">Grade Level (College+)</div>
            </div>
            <div className="bg-orange-500/20 rounded-lg p-3 border border-orange-500/30">
              <div className="text-3xl font-bold text-orange-400">4</div>
              <div className="text-sm text-gray-300">Procedural Burdens</div>
            </div>
          </div>
        )}

        {showAfter && (
          <div>
            <div className="grid grid-cols-2 gap-4 text-center mb-6">
              <div className="bg-green-500/20 rounded-lg p-3 border border-green-500/30">
                <div className="text-3xl font-bold text-green-400">8.5</div>
                <div className="text-sm text-gray-300">Grade Level (8th grade)</div>
              </div>
              <div className="bg-blue-500/20 rounded-lg p-3 border border-blue-500/30">
                <div className="text-3xl font-bold text-blue-400">-62%</div>
                <div className="text-sm text-gray-300">Complexity Reduction</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold flex items-center gap-2">
                <AlertCircle size={18} className="text-yellow-400" />
                Identified Burdens
              </h4>
              {afterAnalysis.burdens.map((burden, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-black/30 rounded-lg p-3">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    burden.severity === 'high' ? 'bg-red-500/30 text-red-300' : 'bg-yellow-500/30 text-yellow-300'
                  }`}>
                    {burden.type}
                  </span>
                  <p className="text-sm flex-1">{burden.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl p-6">
          <Brain className="text-green-400 mb-2" size={32} />
          <h3 className="font-bold mb-2">90%+ Accuracy</h3>
          <p className="text-sm text-gray-300">Human-validated burden classification</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6">
          <Search className="text-blue-400 mb-2" size={32} />
          <h3 className="font-bold mb-2">100% Citations</h3>
          <p className="text-sm text-gray-300">All findings linked to source text</p>
        </div>
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6">
          <Zap className="text-purple-400 mb-2" size={32} />
          <h3 className="font-bold mb-2">Real-time Analysis</h3>
          <p className="text-sm text-gray-300">Process entire state codes in minutes</p>
        </div>
      </div>
    </div>
  );
};

// 3. Cost/ROI Calculator
const CostCalculator = () => {
  const [stateCount, setStateCount] = useState(10);
  const [includeModules, setIncludeModules] = useState({
    semantic: false,
    rewrite: false,
    portal: false,
    ontology: false
  });

  const baseCost = 12500000; // $12.5M midpoint for 50 states
  const perStateCost = baseCost / 50;
  
  const moduleCosts = {
    semantic: 5500000,
    rewrite: 3850000,
    portal: 1175000,
    ontology: 2150000
  };

  const totalCost = useMemo(() => {
    let cost = perStateCost * stateCount;
    Object.keys(includeModules).forEach(key => {
      if (includeModules[key]) cost += moduleCosts[key];
    });
    return cost;
  }, [stateCount, includeModules]);

  const annualSavings = stateCount * 2500000; // $2.5M per state in compliance costs
  const yearsToBreakeven = totalCost / annualSavings;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Investment Calculator</h2>
        <p className="text-gray-300 text-lg">Customize your implementation and see the ROI</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h3 className="font-bold mb-4">Number of States</h3>
            <input
              type="range"
              min="1"
              max="50"
              value={stateCount}
              onChange={(e) => setStateCount(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-2 text-sm text-gray-400">
              <span>1</span>
              <span className="text-2xl font-bold text-white">{stateCount}</span>
              <span>50</span>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h3 className="font-bold mb-4">Optional Modules</h3>
            <div className="space-y-3">
              {[
                { key: 'semantic', name: 'Semantic Burden Detection', cost: '$3-8M' },
                { key: 'rewrite', name: 'Simplification Engine', cost: '$2.2-5.5M' },
                { key: 'portal', name: 'Public Portal', cost: '$750K-1.6M' },
                { key: 'ontology', name: 'Cross-State Ontology', cost: '$1.3-3M' }
              ].map(module => (
                <label key={module.key} className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 rounded">
                  <input
                    type="checkbox"
                    checked={includeModules[module.key]}
                    onChange={(e) => setIncludeModules({...includeModules, [module.key]: e.target.checked})}
                    className="w-5 h-5"
                  />
                  <div className="flex-1">
                    <div className="font-semibold">{module.name}</div>
                    <div className="text-sm text-gray-400">{module.cost}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-8 text-center">
            <div className="text-sm uppercase tracking-wide mb-2 opacity-80">Total Investment</div>
            <div className="text-5xl font-bold mb-2">${(totalCost / 1000000).toFixed(1)}M</div>
            <div className="text-sm opacity-80">${(totalCost / stateCount / 1000).toFixed(0)}K per state</div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-4">
            <h3 className="font-bold text-xl">Projected Returns</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/30">
                <div className="text-sm text-gray-300 mb-1">Annual Savings</div>
                <div className="text-2xl font-bold text-green-400">${(annualSavings / 1000000).toFixed(1)}M</div>
              </div>
              <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
                <div className="text-sm text-gray-300 mb-1">Break-even</div>
                <div className="text-2xl font-bold text-blue-400">{yearsToBreakeven.toFixed(1)} yrs</div>
              </div>
            </div>

            <div className="bg-black/40 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">5-Year Savings</span>
                <span className="font-bold text-green-400">${((annualSavings * 5 - totalCost) / 1000000).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">10-Year ROI</span>
                <span className="font-bold text-green-400">{(((annualSavings * 10) / totalCost) * 100).toFixed(0)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <TrendingDown className="text-yellow-400" size={18} />
              Cost Efficiency at Scale
            </h4>
            <p className="text-sm text-gray-300">Per-state costs drop from $500K (first states) to $50-150K after infrastructure is established</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Implementation Timeline
const TimelineViz = () => {
  const [selectedPhase, setSelectedPhase] = useState(null);

  const phases = [
    {
      name: 'Pilot Phase',
      months: '0-9',
      states: '2-3 states',
      cost: '$2-3M',
      deliverables: [
        'Custom extraction pipelines',
        'USLM conversion for pilots',
        'Working diagnostic tools',
        'User validation & refinement'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Scaling Phase',
      months: '9-24',
      states: '5-10 additional states',
      cost: '$5-8M',
      deliverables: [
        'Semi-automated extraction',
        'Advanced AI capabilities',
        'Public-facing tools',
        'Cross-state analytics'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Nationwide Coverage',
      months: '24-48',
      states: 'Remaining 37-43 states',
      cost: '$50-150K per state',
      deliverables: [
        'Mature tooling deployment',
        'Ecosystem development',
        'Continuous improvement',
        'Sustainable governance'
      ],
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Implementation Roadmap</h2>
        <p className="text-gray-300 text-lg">Phased approach balancing quick wins with comprehensive coverage</p>
      </div>

      <div className="relative">
        {/* Timeline bar */}
        <div className="absolute top-12 left-0 right-0 h-1 bg-white/20"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {phases.map((phase, idx) => (
            <div key={idx} className="relative">
              <button
                onClick={() => setSelectedPhase(selectedPhase === idx ? null : idx)}
                className={`w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-6 transition-all ${
                  selectedPhase === idx ? 'scale-105 shadow-2xl' : ''
                }`}
              >
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-slate-900 flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                
                <div className="text-center mt-4">
                  <h3 className="text-xl font-bold mb-2">{phase.name}</h3>
                  <div className="text-sm text-gray-400 mb-4">{phase.months} months</div>
                  
                  <div className="space-y-2">
                    <div className="bg-blue-500/20 rounded-lg p-2">
                      <div className="text-sm text-gray-300">Coverage</div>
                      <div className="font-bold">{phase.states}</div>
                    </div>
                    <div className="bg-purple-500/20 rounded-lg p-2">
                      <div className="text-sm text-gray-300">Investment</div>
                      <div className="font-bold">{phase.cost}</div>
                    </div>
                  </div>
                </div>
              </button>

              {selectedPhase === idx && (
                <div className="mt-4 bg-black/60 border border-white/20 rounded-xl p-4">
                  <h4 className="font-semibold mb-3">Key Deliverables:</h4>
                  <ul className="space-y-2">
                    {phase.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Zap className="text-yellow-400" />
            Track 1: Quick Wins
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              Working tools in 6-9 months
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              Immediate value demonstration
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              User feedback drives refinement
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Building2 className="text-purple-400" />
            Track 2: Standards Adoption
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Stakeholder engagement from day one
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Schema refinement during pilots
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              Governance model established
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// 5. Ecosystem Growth Visualization
const EcosystemViz = () => {
  const [timeframe, setTimeframe] = useState(1); // years

  const ecosystemNodes = [
    { id: 'core', name: 'Open Infrastructure', type: 'core' },
    { id: 'research', name: 'Academic Research', type: 'user', count: timeframe * 8 },
    { id: 'civic', name: 'Civic Tech Apps', type: 'user', count: timeframe * 12 },
    { id: 'commercial', name: 'Commercial Tools', type: 'user', count: timeframe * 6 },
    { id: 'journalism', name: 'Investigative Journalism', type: 'user', count: timeframe * 4 },
    { id: 'govt', name: 'Government Agencies', type: 'user', count: timeframe * 15 }
  ];

  const totalProjects = ecosystemNodes.reduce((sum, node) => sum + (node.count || 0), 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Ecosystem Development</h2>
        <p className="text-gray-300 text-lg">Open infrastructure enables exponential value creation</p>
      </div>

      <div className="bg-white/5 rounded-xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold">Project Timeline</h3>
          <div className="flex gap-2">
            {[1, 3, 5].map(year => (
              <button
                key={year}
                onClick={() => setTimeframe(year)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  timeframe === year
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-gray-300'
                }`}
              >
                Year {year}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-96 flex items-center justify-center">
          {/* Central hub */}
          <div className="absolute z-10 w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
            <div className="text-center">
              <Network size={32} />
              <div className="text-xs mt-1 font-semibold">Core</div>
            </div>
          </div>

          {/* Surrounding ecosystem nodes */}
          {ecosystemNodes.slice(1).map((node, idx) => {
            const angle = (idx / (ecosystemNodes.length - 1)) * 2 * Math.PI;
            const radius = 160;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={node.id}
                className="absolute transition-all duration-500"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  opacity: node.count > 0 ? 1 : 0.3
                }}
              >
                <div className="relative">
                  {/* Connection line */}
                  <svg className="absolute top-1/2 left-1/2 -z-10" style={{
                    width: radius * 2,
                    height: radius * 2,
                    transform: `translate(-50%, -50%) rotate(${idx * (360 / (ecosystemNodes.length - 1))}deg)`
                  }}>
                    <line x1={radius} y1={radius} x2={radius} y2="0" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                  </svg>

                  <div className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 w-40 transition-all hover:scale-105">
                    <Users size={24} className="text-blue-400 mb-2" />
                    <h4 className="font-semibold text-sm mb-1">{node.name}</h4>
                    <div className="text-2xl font-bold text-green-400">{node.count}</div>
                    <div className="text-xs text-gray-400">projects</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-green-400 mb-2">{totalProjects}</div>
          <div className="text-sm text-gray-300">Total Ecosystem Projects</div>
          <div className="text-xs text-gray-500 mt-1">Year {timeframe}</div>
        </div>

        <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-blue-400 mb-2">{timeframe * 50}</div>
          <div className="text-sm text-gray-300">States Using Infrastructure</div>
          <div className="text-xs text-gray-500 mt-1">Cumulative adoption</div>
        </div>

        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-purple-400 mb-2">{(totalProjects * 2.5).toFixed(0)}M</div>
          <div className="text-sm text-gray-300">Annual Hours Saved</div>
          <div className="text-xs text-gray-500 mt-1">Across all users</div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30 rounded-xl p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Zap className="text-yellow-400" />
          Network Effects
        </h3>
        <p className="text-gray-300 mb-4">Each new state and tool adds value to the entire ecosystem. Compare this to proprietary approaches where each implementation starts from scratch.</p>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-semibold mb-2">With Open Infrastructure:</div>
            <ul className="space-y-1 text-gray-300">
              <li>• Cost per state drops 90%</li>
              <li>• Tools work across all states</li>
              <li>• Innovation compounds</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Without It:</div>
            <ul className="space-y-1 text-gray-300">
              <li>• $500K per state, every time</li>
              <li>• Incompatible systems</li>
              <li>• Vendor lock-in</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegulatoryInfrastructure;
