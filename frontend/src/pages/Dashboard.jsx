import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Box,
  CheckCircle2,
  Clock,
  Code2,
  FileCode2,
  GitFork,
  Layers,
  Lightbulb,
  Map,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";
import TechChart from "../components/Charts/TechChart";
import RiskChart from "../components/Charts/RiskChart";
import TimelineChart from "../components/Charts/TimelineChart";
import ComplexityChart from "../components/Charts/ComplexityChart";

const STORAGE_KEY = "repovision_analysis_result";

function GradientText({ children, className = "" }) {
  return (
    <span
      className={`bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}

function GlowOrb({ className = "", color = "blue" }) {
  const colors = {
    blue: "bg-[#3B82F6]/20",
    purple: "bg-[#8B5CF6]/20",
  };
  return (
    <div
      className={`absolute rounded-full blur-[100px] pointer-events-none ${colors[color]} ${className}`}
    />
  );
}

function PremiumCard({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`relative group rounded-2xl border border-white/[0.06] bg-[#0B1220]/80 backdrop-blur-xl overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/[0.04] via-transparent to-[#8B5CF6]/[0.04]" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function SkeletonBlock({ className = "" }) {
  return <div className={`animate-pulse rounded-xl bg-white/[0.05] ${className}`} />;
}

function getRiskColor(level = "") {
  const value = level.toLowerCase();
  if (value.includes("high")) return "#EF4444";
  if (value.includes("medium")) return "#F59E0B";
  return "#22C55E";
}

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [data, setData] = useState(location.state || null);
  const [loading, setLoading] = useState(!location.state);

  useEffect(() => {
    if (location.state) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(location.state));
      setData(location.state);
      setLoading(false);
      return;
    }

    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      setData(JSON.parse(stored));
      setLoading(false);
      return;
    }

    navigate("/", { replace: true });
  }, [location.state, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] text-white px-6 py-10">
        <div className="max-w-7xl mx-auto space-y-6">
          <SkeletonBlock className="h-10 w-64" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <SkeletonBlock key={item} className="h-28" />
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <SkeletonBlock className="h-96" />
            <SkeletonBlock className="h-96" />
          </div>
        </div>
      </div>
    );
  }

  if (!data?.success) {
    return null;
  }

  const { repository, stack, migration, analysis } = data;

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <GlowOrb className="w-[600px] h-[600px] -top-48 -left-48" color="blue" />
        <GlowOrb className="w-[500px] h-[500px] top-1/3 -right-48" color="purple" />
      </div>

      <div className="relative z-10">
        <header className="border-b border-white/[0.06] bg-[#050816]/80 backdrop-blur-xl sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-[#CBD5E1]">RepoVision AI Dashboard</p>
                <h1 className="text-lg font-semibold">{repository?.name}</h1>
              </div>
            </div>
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-sm text-[#CBD5E1] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              New Analysis
            </button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 backdrop-blur-sm text-sm text-[#3B82F6] font-medium mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Analysis Complete
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
              Migration <GradientText>Impact Report</GradientText>
            </h2>
            <p className="text-[#CBD5E1] max-w-3xl">
              {migration?.currentTech || "Current stack"} → {migration?.targetTech || "Target stack"}
              {migration?.customScenario ? ` · ${migration.customScenario}` : ""}
            </p>
          </motion.div>

          {/* A. Repository Overview */}
          <section>
            <SectionHeading title="Repository Overview" icon={Box} />
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Repository", value: repository?.name?.split("/").pop() || "N/A", icon: Box },
                { label: "Stars", value: repository?.stars?.toLocaleString() || "0", icon: Star },
                { label: "Forks", value: repository?.forks?.toLocaleString() || "0", icon: GitFork },
                { label: "Main Language", value: repository?.mainLanguage || "Unknown", icon: Code2 },
                { label: "Total Files", value: repository?.totalFiles?.toLocaleString() || "0", icon: FileCode2 },
              ].map((item) => (
                <PremiumCard key={item.label} className="p-5 col-span-1">
                  <div className="flex items-center gap-2 mb-3 text-[#CBD5E1]">
                    <item.icon className="w-4 h-4 text-[#3B82F6]" />
                    <span className="text-xs sm:text-sm">{item.label}</span>
                  </div>
                  <p className="text-lg sm:text-xl font-bold truncate">{item.value}</p>
                </PremiumCard>
              ))}
            </div>
          </section>

          {/* Top metrics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Risk Level", value: analysis.riskLevel, color: getRiskColor(analysis.riskLevel), icon: AlertTriangle },
              { label: "Complexity Score", value: `${analysis.complexity}/100`, color: "#F59E0B", icon: Layers },
              { label: "Success Probability", value: `${analysis.successProbability}%`, color: "#22C55E", icon: Target },
              { label: "Estimated Effort", value: analysis.effort, color: "#3B82F6", icon: Clock },
            ].map((metric) => (
              <PremiumCard key={metric.label} className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-white/[0.04]" style={{ color: metric.color }}>
                    <metric.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm text-[#CBD5E1]">{metric.label}</span>
                </div>
                <p className="text-2xl font-bold" style={{ color: metric.color }}>
                  {metric.value}
                </p>
              </PremiumCard>
            ))}
          </div>

          {/* B. Technology Stack */}
          <section>
            <SectionHeading title="Technology Stack" icon={Code2} />
            <PremiumCard className="p-6">
              <div className="flex flex-wrap gap-2 mb-6">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <TechChart data={analysis.charts?.techDistribution} />
            </PremiumCard>
          </section>

          {/* C. Risk Analysis */}
          <section>
            <SectionHeading title="Risk Analysis" icon={AlertTriangle} />
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard className="p-6">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-sm text-[#CBD5E1] mb-1">Risk Score</p>
                    <p className="text-4xl font-bold" style={{ color: getRiskColor(analysis.riskLevel) }}>
                      {analysis.riskScore}
                      <span className="text-lg text-[#CBD5E1]">/100</span>
                    </p>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium border"
                    style={{
                      color: getRiskColor(analysis.riskLevel),
                      borderColor: `${getRiskColor(analysis.riskLevel)}33`,
                      backgroundColor: `${getRiskColor(analysis.riskLevel)}15`,
                    }}
                  >
                    {analysis.riskLevel}
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/[0.06] overflow-hidden mb-4">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${analysis.riskScore}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${getRiskColor(analysis.riskLevel)}, ${getRiskColor(analysis.riskLevel)}aa)`,
                    }}
                  />
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{analysis.overview}</p>
              </PremiumCard>

              <PremiumCard className="p-6">
                <h3 className="font-semibold mb-4">Risk By Module</h3>
                <RiskChart data={analysis.charts?.riskByModule} />
              </PremiumCard>
            </div>
          </section>

          {/* D. AI Recommendations */}
          <section>
            <SectionHeading title="AI Recommendations" icon={Lightbulb} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {analysis.recommendations.map((rec, index) => (
                <PremiumCard key={`${rec.title}-${index}`} className="p-5">
                  <span className="text-xs font-mono text-[#3B82F6] mb-2 block">
                    REC-{String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold mb-2">{rec.title}</h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{rec.description}</p>
                </PremiumCard>
              ))}
            </div>
          </section>

          {/* E. Migration Roadmap */}
          <section>
            <SectionHeading title="Migration Roadmap" icon={Map} />
            <PremiumCard className="p-6 lg:p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  {analysis.migrationRoadmap.map((phase, index) => (
                    <div key={`${phase.phase}-${index}`} className="relative pl-8">
                      {index !== analysis.migrationRoadmap.length - 1 && (
                        <div className="absolute left-[11px] top-8 bottom-0 w-px bg-gradient-to-b from-[#3B82F6]/40 to-transparent" />
                      )}
                      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-[10px] font-bold">
                        {index + 1}
                      </div>
                      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-[#3B82F6]">{phase.phase}</span>
                          <span className="text-xs text-[#CBD5E1]">· {phase.duration}</span>
                        </div>
                        <h3 className="font-semibold mb-1">{phase.title}</h3>
                        <p className="text-sm text-[#CBD5E1]">{phase.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-semibold mb-4">Migration Timeline</h3>
                  <TimelineChart data={analysis.charts?.migrationTimeline} />
                </div>
              </div>
            </PremiumCard>
          </section>

          {/* F. Architecture Insights */}
          <section>
            <SectionHeading title="Architecture Insights" icon={TrendingUp} />
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard className="p-6">
                <div className="space-y-4">
                  {analysis.architectureInsights.map((insight, index) => (
                    <div
                      key={`${insight.title}-${index}`}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#22C55E] mt-1 shrink-0" />
                        <div>
                          <h3 className="font-medium mb-1">{insight.title}</h3>
                          <p className="text-sm text-[#CBD5E1]">{insight.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </PremiumCard>

              <PremiumCard className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-[#EF4444]" />
                  Migration Challenges
                </h3>
                <ul className="space-y-3 mb-6">
                  {analysis.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                      <AlertTriangle className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" />
                      {challenge}
                    </li>
                  ))}
                </ul>

                <h3 className="font-semibold mb-4">Affected Components</h3>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {analysis.affectedComponents.map((comp, index) => (
                    <div
                      key={`${comp.name}-${index}`}
                      className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileCode2 className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                        <span className="text-sm font-medium truncate">{comp.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {comp.files ? (
                          <span className="text-xs text-[#CBD5E1]">{comp.files} files</span>
                        ) : null}
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${
                            comp.impact === "Critical"
                              ? "bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20"
                              : comp.impact === "High"
                                ? "bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20"
                                : "bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/20"
                          }`}
                        >
                          {comp.impact || "Medium"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </PremiumCard>
            </div>
          </section>

          {/* Charts */}
          <section>
            <SectionHeading title="Analytics Overview" icon={BarChart3} />
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard className="p-6">
                <h3 className="font-semibold mb-4">Complexity Analysis</h3>
                <ComplexityChart data={analysis.charts?.complexityAnalysis} />
              </PremiumCard>
              <PremiumCard className="p-6">
                <h3 className="font-semibold mb-4">Detailed Analysis</h3>
                <p className="text-[#CBD5E1] leading-relaxed text-sm sm:text-base">
                  {analysis.detailedAnalysis}
                </p>
              </PremiumCard>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function SectionHeading({ title, icon: Icon }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <Icon className="w-5 h-5 text-[#3B82F6]" />
      <h2 className="text-xl sm:text-2xl font-semibold">{title}</h2>
    </div>
  );
}
