import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sliders, 
  BarChart3, 
  Globe, 
  Layers, 
  Calendar, 
  Users, 
  Unlock, 
  Lock, 
  FileText,
  TrendingUp,
  Sparkles,
  MapPin,
  Tag
} from 'lucide-react';

interface ProjectVisualizerProps {
  type: 'revanta' | 'nexora' | 'aikya' | 'zerocap' | 'bunkgo' | 'alexaaude';
}

export const ProjectVisualizer: React.FC<ProjectVisualizerProps> = ({ type }) => {
  if (type === 'revanta') {
    return <RevantaVisualizer />;
  }
  if (type === 'nexora') {
    return <NexoraVisualizer />;
  }
  if (type === 'aikya') {
    return <AikyaVisualizer />;
  }
  if (type === 'zerocap') {
    return <ZeroCapVisualizer />;
  }
  if (type === 'bunkgo') {
    return <BunkGoVisualizer />;
  }
  if (type === 'alexaaude') {
    return <AlexaAudeVisualizer />;
  }
  return null;
};

/* 01. REVANTA AI — Business Expansion & Market Redevelopment AI */
function RevantaVisualizer() {
  const [selectedRegion, setSelectedRegion] = useState<'APAC' | 'EMEA' | 'LATAM'>('APAC');

  const regionData = {
    APAC: {
      readiness: "87.4%",
      compliance: "Localized (94%)",
      currency: "SGD / INR / JPY",
      friction: "Low tariff tier",
      keyInsight: "High demand for automated procurement and creator micro-licensing workflows.",
    },
    EMEA: {
      readiness: "82.1%",
      compliance: "GDPR Aligned (98%)",
      currency: "EUR / GBP",
      friction: "Moderate data residency",
      keyInsight: "Enterprise demand for compliance-backed org hierarchy simulator.",
    },
    LATAM: {
      readiness: "76.5%",
      compliance: "Draft localized (79%)",
      currency: "BRL / MXN",
      friction: "Cross-border settlement buffer",
      keyInsight: "Emerging freelance ecosystem with surging UPI-like payment rails adoption.",
    },
  };

  return (
    <div className="w-full h-full min-h-[380px] bg-zinc-950 text-zinc-100 rounded-xl p-6 border border-zinc-800/80 flex flex-col justify-between font-sans select-none overflow-hidden relative group">
      {/* Background ambient mesh */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
            Revanta AI · Market Vector Simulator
          </span>
        </div>
        <div className="flex items-center gap-1.5 bg-zinc-900 px-2 py-1 rounded text-[11px] font-mono border border-zinc-800 text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Cross-Border Analysis
        </div>
      </div>

      {/* Region Selector */}
      <div className="grid grid-cols-3 gap-2 my-4">
        {(['APAC', 'EMEA', 'LATAM'] as const).map((region) => (
          <button
            key={region}
            onClick={() => setSelectedRegion(region)}
            className={`text-left px-3 py-2 rounded-lg text-xs font-mono transition-all border ${
              selectedRegion === region
                ? 'bg-zinc-900 border-zinc-600 text-white shadow-sm'
                : 'bg-zinc-950/60 border-zinc-800/60 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'
            }`}
          >
            <div className="text-[10px] text-zinc-500">REGION</div>
            <div className="font-semibold text-sm">{region}</div>
          </button>
        ))}
      </div>

      {/* Live Vector Data Display */}
      <div className="space-y-3 bg-zinc-900/60 border border-zinc-800/60 rounded-lg p-4">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
          <span>EXPANSION READINESS</span>
          <span className="text-emerald-400 font-bold">{regionData[selectedRegion].readiness}</span>
        </div>
        <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
          <motion.div
            className="bg-emerald-400 h-full"
            initial={{ width: '40%' }}
            animate={{ width: regionData[selectedRegion].readiness }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] font-mono border-t border-zinc-800/50">
          <div>
            <span className="text-zinc-500">COMPLIANCE:</span>
            <div className="text-zinc-200">{regionData[selectedRegion].compliance}</div>
          </div>
          <div>
            <span className="text-zinc-500">SETTLEMENT RAILS:</span>
            <div className="text-zinc-200">{regionData[selectedRegion].currency}</div>
          </div>
        </div>

        <div className="pt-2 text-xs text-zinc-400 italic font-sans flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
          <span>{regionData[selectedRegion].keyInsight}</span>
        </div>
      </div>

      {/* Footnote */}
      <div className="pt-3 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800/60">
        <span>AI Models · Data Analysis · Localization Workflows</span>
        <span className="text-zinc-400">v1.2 Ingestion Engine</span>
      </div>
    </div>
  );
}

/* 02. NEXORA — AI-Powered Procurement OS */
function NexoraVisualizer() {
  const [activeVendor, setActiveVendor] = useState<number>(0);

  const vendors = [
    {
      name: "Apex Logistics & Supplies",
      rfqQuote: "$124,500",
      leadTime: "12 days",
      aiScore: "Recommended (Cost & SLA)",
      flags: "Zero compliance risks",
    },
    {
      name: "Vanguard Industrial Tech",
      rfqQuote: "$138,200",
      leadTime: "8 days",
      aiScore: "Fast delivery premium",
      flags: "Contract renewal clause +4%",
    },
    {
      name: "Meridian Hardware Corp",
      rfqQuote: "$119,800",
      leadTime: "24 days",
      aiScore: "Long lead-time penalty",
      flags: "Historic 6-day dispatch jitter",
    },
  ];

  return (
    <div className="w-full h-full min-h-[380px] bg-zinc-950 text-zinc-100 rounded-xl p-6 border border-zinc-800/80 flex flex-col justify-between font-sans select-none overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
            Nexora · RFQ AI Copilot
          </span>
        </div>
        <div className="text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
          Next.js / PostgreSQL
        </div>
      </div>

      {/* Main Procurement Matrix */}
      <div className="my-3 space-y-2">
        <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider flex justify-between">
          <span>Active Bids (RFQ #2026-84)</span>
          <span className="text-zinc-500">3 Vendors In Review</span>
        </div>

        <div className="space-y-1.5">
          {vendors.map((vendor, idx) => (
            <div
              key={vendor.name}
              onClick={() => setActiveVendor(idx)}
              className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                activeVendor === idx
                  ? 'bg-zinc-900 border-zinc-600 shadow-md'
                  : 'bg-zinc-950/60 border-zinc-800/60 hover:border-zinc-700'
              }`}
            >
              <div>
                <div className="text-xs font-medium text-zinc-200">{vendor.name}</div>
                <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-2 mt-0.5">
                  <span>Lead time: {vendor.leadTime}</span>
                  <span>·</span>
                  <span className="text-zinc-400">{vendor.flags}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono font-semibold text-white">{vendor.rfqQuote}</div>
                <div className="text-[10px] font-mono text-blue-400">{vendor.aiScore}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Copilot Recommendation Bar */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-3 text-xs flex items-center justify-between font-mono">
        <div className="flex items-center gap-2 text-zinc-300">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span>Copilot Recommendation: Award PO to <strong>{vendors[activeVendor].name}</strong></span>
        </div>
        <span className="text-[11px] text-emerald-400 font-semibold">Ready to Issue PO</span>
      </div>

      {/* Footer */}
      <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800/60">
        <span>Vendor Onboarding · RFQ · PO · Invoicing</span>
        <span className="text-zinc-400">Spend Analytics Active</span>
      </div>
    </div>
  );
}

/* 03. AIKYA — Organization Intelligence & Management SaaS */
function AikyaVisualizer() {
  const [selectedLayer, setSelectedLayer] = useState<'Director' | 'Manager' | 'IC'>('Manager');

  return (
    <div className="w-full h-full min-h-[380px] bg-zinc-950 text-zinc-100 rounded-xl p-6 border border-zinc-800/80 flex flex-col justify-between font-sans select-none overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
            Aikya · Org Intelligence Simulator
          </span>
        </div>
        <div className="text-[11px] font-mono text-violet-300 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
          Role Overlap Detector
        </div>
      </div>

      {/* Simulator Org Hierarchy Nodes */}
      <div className="my-3 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
          <span>REPORTING LAYER SIMULATION</span>
          <span className="text-zinc-500">Span: 1:6 Ratio</span>
        </div>

        {/* Tree Representation */}
        <div className="flex flex-col items-center gap-2 py-2">
          {/* Top Layer */}
          <div
            onClick={() => setSelectedLayer('Director')}
            className={`cursor-pointer px-4 py-1.5 rounded-lg border text-xs font-mono transition-all ${
              selectedLayer === 'Director'
                ? 'bg-zinc-900 border-zinc-500 text-white'
                : 'bg-zinc-950 border-zinc-800 text-zinc-500'
            }`}
          >
            VP Engineering (1 node)
          </div>

          <div className="w-0.5 h-3 bg-zinc-800" />

          {/* Middle Layer */}
          <div className="flex items-center gap-3">
            {(['Manager'] as const).map(() => (
              <div
                key="mgr"
                onClick={() => setSelectedLayer('Manager')}
                className={`cursor-pointer px-4 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                  selectedLayer === 'Manager'
                    ? 'bg-zinc-900 border-zinc-500 text-white ring-1 ring-violet-500/40'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                }`}
              >
                Eng Leads & Managers (3 nodes)
              </div>
            ))}
          </div>

          <div className="w-0.5 h-3 bg-zinc-800" />

          {/* IC Layer */}
          <div className="flex items-center gap-2">
            {(['IC'] as const).map(() => (
              <div
                key="ic"
                onClick={() => setSelectedLayer('IC')}
                className={`cursor-pointer px-4 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                  selectedLayer === 'IC'
                    ? 'bg-zinc-900 border-zinc-500 text-white'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                }`}
              >
                Cross-Functional Pods (18 engineers)
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Output */}
        <div className="bg-zinc-900/60 border border-zinc-800/70 rounded-lg p-3 font-mono text-xs text-zinc-300 space-y-1">
          <div className="flex justify-between text-zinc-400">
            <span>SELECTED TIER:</span>
            <span className="text-white font-semibold">{selectedLayer} Layer</span>
          </div>
          <div className="text-[11px] text-zinc-400">
            {selectedLayer === 'Director' && "Clean span-of-control. Strategic allocation aligned across product streams."}
            {selectedLayer === 'Manager' && "Bottleneck flagged: 2 overlapping architectural sign-off layers detected. Suggest pod autonomy."}
            {selectedLayer === 'IC' && "High pod density: Product Design and Frontend sync latency minimal. Zero role duplication."}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800/60">
        <span>Workforce Planning · Org Search · Overlap Detection</span>
        <span className="text-zinc-400">Next.js · AI Models</span>
      </div>
    </div>
  );
}

/* 04. ZEROCAP — Trust-less Delivery Platform for Freelancers */
function ZeroCapVisualizer() {
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [watermarkDensity, setWatermarkDensity] = useState<number>(75);

  return (
    <div className="w-full h-full min-h-[380px] bg-zinc-950 text-zinc-100 rounded-xl p-6 border border-zinc-800/80 flex flex-col justify-between font-sans select-none overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
            ZeroCap · Pay-to-Unlock Engine
          </span>
        </div>
        <div className="text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
          UPI Instant Settlement
        </div>
      </div>

      {/* Watermarked Preview Canvas */}
      <div className="my-3 relative rounded-lg border border-zinc-800 bg-zinc-900/90 p-4 h-40 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Dynamic Watermark grid overlay */}
        {!unlocked && (
          <div 
            className="absolute inset-0 pointer-events-none flex flex-wrap items-center justify-center gap-8 font-mono text-xs font-bold uppercase rotate-[-15deg] select-none text-zinc-700/60"
            style={{ opacity: watermarkDensity / 100 }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="tracking-widest">
                PROTECTED · ZEROCAP
              </span>
            ))}
          </div>
        )}

        <div className="relative z-10 space-y-1">
          <div className="text-xs font-mono text-zinc-400">DELIVERABLE ASSET #892</div>
          <div className="text-sm font-semibold text-white">
            {unlocked ? "Master Assets & Source Files Unlocked" : "Client Design System & Production Code"}
          </div>
          <div className="text-xs font-mono text-zinc-400">
            {unlocked ? "Status: Verified & Downloadable (Lossless)" : "Status: Protected with Dynamic Watermark"}
          </div>
        </div>

        <div className="mt-3 relative z-10">
          <button
            onClick={() => setUnlocked(!unlocked)}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-2 ${
              unlocked
                ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
                : 'bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold shadow-md'
            }`}
          >
            {unlocked ? (
              <>
                <Lock className="w-3 h-3" /> Re-engage Watermark
              </>
            ) : (
              <>
                <Unlock className="w-3 h-3" /> Simulate UPI Unlock (₹4,500)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Watermark slider controller */}
      <div className="bg-zinc-900/60 border border-zinc-800/70 rounded-lg p-3 font-mono text-xs space-y-1">
        <div className="flex justify-between text-zinc-400 text-[11px]">
          <span>DYNAMIC WATERMARK DENSITY</span>
          <span>{unlocked ? 'DISABLED' : `${watermarkDensity}%`}</span>
        </div>
        <input
          type="range"
          min="20"
          max="100"
          disabled={unlocked}
          value={watermarkDensity}
          onChange={(e) => setWatermarkDensity(Number(e.target.value))}
          className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400 disabled:opacity-30"
        />
      </div>

      {/* Footer */}
      <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800/60">
        <span>Trust-less Escrow-Free Architecture</span>
        <span className="text-zinc-400">Payments · UPI · Web</span>
      </div>
    </div>
  );
}

/* 05. BUNKGO — Hyperlocal Event Discovery Platform */
function BunkGoVisualizer() {
  const [selectedTag, setSelectedTag] = useState<'All' | 'Tech & Build' | 'Design Meet' | 'Hackathon'>('Tech & Build');

  const events = [
    {
      title: "Navi Mumbai Product & Tech Meet",
      loc: "Vashi, Navi Mumbai",
      date: "Saturday, 4:00 PM",
      category: "Tech & Build",
      spots: "8 spots left",
    },
    {
      title: "UI/UX & Design Critique Circle",
      loc: "CBD Belapur, Navi Mumbai",
      date: "Sunday, 11:00 AM",
      category: "Design Meet",
      spots: "Full · Waitlist",
    },
    {
      title: "Autonomous Agents Hackday",
      loc: "Sanpada, Navi Mumbai",
      date: "Next Sat, 10:00 AM",
      category: "Hackathon",
      spots: "14 spots left",
    },
  ];

  const filtered = selectedTag === 'All' ? events : events.filter(e => e.category === selectedTag);

  return (
    <div className="w-full h-full min-h-[380px] bg-zinc-950 text-zinc-100 rounded-xl p-6 border border-zinc-800/80 flex flex-col justify-between font-sans select-none overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-72 h-72 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
            BunkGo · Hyperlocal Event Discovery
          </span>
        </div>
        <div className="text-[11px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
          Next.js 16 / shadcn
        </div>
      </div>

      {/* Category Pills (Functional filter buttons) */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1 my-2 scrollbar-none">
        {(['All', 'Tech & Build', 'Design Meet', 'Hackathon'] as const).map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-2.5 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors border ${
              selectedTag === tag
                ? 'bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      <div className="space-y-2 my-2">
        {filtered.map((item) => (
          <div
            key={item.title}
            className="p-3 bg-zinc-900/60 border border-zinc-800/60 rounded-lg flex items-center justify-between hover:border-zinc-700 transition-colors"
          >
            <div className="space-y-0.5">
              <div className="text-xs font-medium text-zinc-200">{item.title}</div>
              <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-zinc-400" /> {item.loc}
                </span>
                <span>·</span>
                <span>{item.date}</span>
              </div>
            </div>
            <div className="text-right text-[11px] font-mono">
              <span className="text-rose-400 font-medium">{item.spots}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Booking flow status */}
      <div className="bg-zinc-900/50 border border-zinc-800/60 rounded-lg px-3 py-2 text-xs font-mono text-zinc-400 flex items-center justify-between">
        <span>Instant RSVP · QR Pass Verification</span>
        <span className="text-emerald-400">99.8% Booking Uptime</span>
      </div>

      {/* Footer */}
      <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800/60">
        <span>Location / Category Discovery · Responsive Booking Flows</span>
        <span className="text-zinc-400">Organizer Analytics</span>
      </div>
    </div>
  );
}

/* 06. ALEXAAUDE — AI Family Operating System */
function AlexaAudeVisualizer() {
  const [activeTab, setActiveTab] = useState<'schedule' | 'finances' | 'home'>('schedule');

  return (
    <div className="w-full h-full min-h-[380px] bg-zinc-950 text-zinc-100 rounded-xl p-6 border border-zinc-800/80 flex flex-col justify-between font-sans select-none overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300">
            AlexaAude · Family OS Intelligence
          </span>
        </div>
        <div className="text-[11px] font-mono text-indigo-300 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
          Persistent AI Context
        </div>
      </div>

      {/* Domain Switcher */}
      <div className="grid grid-cols-3 gap-2 my-3">
        {[
          { id: 'schedule', label: 'Schedule & Calendar' },
          { id: 'finances', label: 'Money & Savings' },
          { id: 'home', label: 'Smart Home & Care' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`text-center px-2 py-1.5 rounded-lg text-xs font-mono transition-all border ${
              activeTab === tab.id
                ? 'bg-zinc-900 border-zinc-600 text-white shadow-xs'
                : 'bg-zinc-950 border-zinc-800/60 text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dynamic Family OS Insights */}
      <div className="bg-zinc-900/60 border border-zinc-800/70 rounded-lg p-4 font-mono text-xs space-y-2.5 my-1">
        {activeTab === 'schedule' && (
          <>
            <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-800/60 pb-2">
              <span className="text-white font-medium">Cross-Calendar Conflict Resolved</span>
              <span className="text-emerald-400 text-[11px]">Synced</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
              Maya's Class PTM shifted from Thursday to Friday 3:00 PM. Work review rescheduled automatically to avoid overlap.
            </p>
            <div className="text-[10px] text-indigo-300 flex items-center gap-1.5 pt-1">
              <span>● Proactive action: Pick-up reminder dispatched to Dad's device.</span>
            </div>
          </>
        )}

        {activeTab === 'finances' && (
          <>
            <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-800/60 pb-2">
              <span className="text-white font-medium">Household Budget & Recurring EMIs</span>
              <span className="text-emerald-400 text-[11px]">Healthy Cashflow</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
              Vacation fund target reached (84%). Identified ₹3,200/mo duplicate OTT streaming subscriptions ready for one-click cancellation.
            </p>
            <div className="text-[10px] text-indigo-300 flex items-center gap-1.5 pt-1">
              <span>● Proactive action: Annual insurance renewal premium staged for next week.</span>
            </div>
          </>
        )}

        {activeTab === 'home' && (
          <>
            <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-800/60 pb-2">
              <span className="text-white font-medium">Appliance Warranties & Maintenance</span>
              <span className="text-amber-400 text-[11px]">Action Due</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
              HVAC annual servicing recommended based on 1,400 run-hours. Manufacturer warranty active till Dec 2026.
            </p>
            <div className="text-[10px] text-indigo-300 flex items-center gap-1.5 pt-1">
              <span>● Proactive action: Pre-selected 3 authorized service slots for approval.</span>
            </div>
          </>
        )}
      </div>

      {/* Unified Intelligent Layer Note */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-lg px-3 py-2 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
        <span>One Intelligent Family Layer</span>
        <span className="text-indigo-400">Understands · Predicts · Plans · Executes</span>
      </div>

      {/* Footer */}
      <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800/60">
        <span>AI Models · Next.js · TypeScript</span>
        <span className="text-zinc-400">alexaude.vercel.app</span>
      </div>
    </div>
  );
}
