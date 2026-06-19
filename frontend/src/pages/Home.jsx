import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Sparkles,
  GitBranch,
  Shield,
  Brain,
  Search,
  AlertTriangle,
  Clock,
  Map,
  Lightbulb,
  Upload,
  ArrowRight,
  Play,
  ChevronDown,
  CheckCircle2,
  Layers,
  Database,
  Server,
  Zap,
  Target,
  Globe,
  Menu,
  X,
  GitCommit,
  Cpu,
  ArrowUpRight,
  FolderGit2,
  Share2,
  Briefcase,
  Video,
} from "lucide-react";

/* ─── Utility Components ─── */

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
    green: "bg-[#22C55E]/15",
  };
  return (
    <div
      className={`absolute rounded-full blur-[100px] pointer-events-none ${colors[color]} ${className}`}
    />
  );
}

function AnimatedCounter({ end, suffix = "", duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function SectionBadge({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 backdrop-blur-sm text-sm text-[#3B82F6] font-medium mb-6"
    >
      <Sparkles className="w-3.5 h-3.5" />
      {children}
    </motion.div>
  );
}

function PremiumCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative group rounded-2xl border border-white/[0.06] bg-[#0B1220]/80 backdrop-blur-xl overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/[0.04] via-transparent to-[#8B5CF6]/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

const PRESETS = [
  { from: "MongoDB", to: "PostgreSQL", label: "MongoDB → PostgreSQL" },
  { from: "REST", to: "GraphQL", label: "REST → GraphQL" },
  { from: "Monolith", to: "Microservices", label: "Monolith → Microservices" },
  { from: "Express", to: "Fastify", label: "Express → Fastify" },
  { from: "Firebase", to: "Supabase", label: "Firebase → Supabase" },
];

const FAQS = [
  {
    q: "How accurate are the architecture risk predictions?",
    a: "RepoVision AI analyzes your repository structure, dependency graph, code patterns, and historical migration data to deliver predictions with 95% accuracy. Our models are trained on 50,000+ real-world architecture migrations.",
  },
  {
    q: "Which repositories and platforms are supported?",
    a: "We support GitHub, GitLab, and Bitbucket repositories. You can analyze public and private repos by connecting your account. Monorepos, polyrepos, and multi-language codebases are fully supported.",
  },
  {
    q: "Can I simulate custom migration scenarios?",
    a: "Yes. Beyond preset migrations, you can define fully custom scenarios — technology swaps, architectural pattern changes, infrastructure migrations, or hybrid combinations. The AI adapts its analysis to your specific context.",
  },
  {
    q: "Is my source code stored or shared?",
    a: "Never. RepoVision AI performs read-only analysis via secure API connections. Your code is processed in ephemeral containers and never persisted. We are SOC 2 Type II compliant and GDPR ready.",
  },
  {
    q: "How does pricing work for teams?",
    a: "We offer a generous free tier for individual developers (5 analyses/month). Team plans start at $49/seat/month with unlimited analyses, shared dashboards, and priority AI processing. Enterprise plans include custom SLAs and on-premise deployment.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "RepoVision AI saved us 3 months of planning on our MongoDB to PostgreSQL migration. The risk assessment was spot-on — it flagged issues our team missed in two weeks of manual review.",
    name: "Sarah Chen",
    role: "VP of Engineering",
    company: "ScaleFlow",
    avatar: "SC",
  },
  {
    quote:
      "We evaluated 4 migration paths for our monolith decomposition. RepoVision's roadmap gave us confidence to commit to a phased approach that shipped 40% faster than projected.",
    name: "Marcus Williams",
    role: "Staff Architect",
    company: "DataPulse",
    avatar: "MW",
  },
  {
    quote:
      "The architecture intelligence is genuinely impressive. It understood our NestJS codebase patterns and generated recommendations that aligned with our team's expertise level.",
    name: "Elena Rodriguez",
    role: "CTO",
    company: "CloudNest",
    avatar: "ER",
  },
];

/* ─── Main Component ─── */

export default function Home() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");
  const [currentTech, setCurrentTech] = useState("");
  const [targetTech, setTargetTech] = useState("");
  const [customScenario, setCustomScenario] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Analysis", href: "#analysis" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  const applyPreset = (preset) => {
    setCurrentTech(preset.from);
    setTargetTech(preset.to);
  };

  const handleAnalyze = () => {
    if (!repoUrl.trim()) return;

    const repoRegex =
  /^https?:\/\/(www\.)?(github\.com|gitlab\.com)\/[^\/]+\/[^\/]+/i;

if (!repoRegex.test(repoUrl)) {
  alert("Please enter a valid GitLab or GitHub repository URL");
  return;
}

    navigate("/analysis", {
      state: {
        repoUrl: repoUrl.trim(),
        currentTech: currentTech.trim(),
        targetTech: targetTech.trim(),
        customScenario: customScenario.trim(),
      },
    });
  };

  const scrollTo = (href) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-x-hidden">
      {/* Global Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
        <GlowOrb className="w-[600px] h-[600px] -top-48 -left-48" color="blue" />
        <GlowOrb className="w-[500px] h-[500px] top-1/3 -right-48" color="purple" />
        <GlowOrb className="w-[400px] h-[400px] bottom-0 left-1/3" color="blue" />
      </div>

      {/* ─── NAVBAR ─── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050816]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-[#3B82F6]/25 group-hover:shadow-[#3B82F6]/40 transition-shadow">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold tracking-tight">
                RepoVision <GradientText>AI</GradientText>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm text-[#CBD5E1] hover:text-white transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => scrollTo("#analysis")}
                className="relative px-5 py-2.5 rounded-xl text-sm font-medium text-white overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] transition-all group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] blur-lg opacity-50 group-hover:opacity-80 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  Start Analysis
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>

            <button
              className="lg:hidden p-2 text-[#CBD5E1]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0B1220]/95 backdrop-blur-xl border-b border-white/[0.06]"
            >
              <div className="px-6 py-4 space-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollTo(link.href)}
                    className="block w-full text-left py-2 text-[#CBD5E1] hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollTo("#analysis")}
                  className="w-full mt-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white font-medium"
                >
                  Start Analysis
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section className="relative z-10 pt-32 lg:pt-40 pb-20 lg:pb-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 backdrop-blur-sm text-sm text-[#A78BFA] font-medium mb-8">
                <Brain className="w-3.5 h-3.5" />
                AI Powered Architecture Intelligence
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight mb-6">
                Predict{" "}
                <GradientText>Technology Migration</GradientText>{" "}
                Risks Before You Build
              </h1>

              <p className="text-lg lg:text-xl text-[#CBD5E1] leading-relaxed mb-10 max-w-xl">
                Analyze repositories, simulate architecture changes, estimate engineering effort, and generate migration roadmaps using AI.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo("#analysis")}
                  className="relative px-7 py-3.5 rounded-xl font-medium text-white overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] blur-xl opacity-40 group-hover:opacity-70 transition-opacity" />
                  <span className="relative flex items-center gap-2">
                    Start Free Analysis
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <button
  className="px-7 py-3.5 rounded-xl font-medium text-[#CBD5E1] border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:bg-white/[0.06] hover:text-white hover:border-white/20 transition-all flex items-center gap-2 group"
  onClick={() => setShowVideo(true)}
>
  <Play className="w-4 h-4 fill-current" />
  Watch Demo
</button>  
              </div>

              <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/[0.06]">
                <div className="flex -space-x-2">
                  {["SC", "MW", "ER", "JK"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] border-2 border-[#050816] flex items-center justify-center text-xs font-bold"
                    >
                      {initials}
                  
                 </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Trusted by 2,400+ engineers</p>
                  <p className="text-xs text-[#CBD5E1]">across 180+ companies worldwide</p>
                </div>
              </div>
            </motion.div>

            {/* Right — Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 lg:-left-8 z-20"
              >
                <div className="px-4 py-3 rounded-xl bg-[#0B1220]/90 backdrop-blur-xl border border-[#22C55E]/20 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span className="text-xs font-medium text-[#22C55E]">82% Success Rate</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-2 -right-2 lg:-right-6 z-20"
              >
                <div className="px-4 py-3 rounded-xl bg-[#0B1220]/90 backdrop-blur-xl border border-[#F59E0B]/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
                    <span className="text-xs font-medium text-[#F59E0B]">Risk: Medium-High</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -right-4 lg:-right-8 z-20"
              >
                <div className="px-4 py-3 rounded-xl bg-[#0B1220]/90 backdrop-blur-xl border border-[#3B82F6]/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#3B82F6]" />
                    <span className="text-xs font-medium text-[#3B82F6]">8–12 weeks effort</span>
                  </div>
                </div>
              </motion.div>

              {/* Main Dashboard Card */}
              <div className="relative rounded-2xl border border-white/[0.08] bg-[#0B1220]/60 backdrop-blur-2xl p-1 shadow-[0_0_80px_rgba(59,130,246,0.12)]">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/10" />
                <div className="relative rounded-xl bg-[#050816]/80 p-6 lg:p-8">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                      <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                      <div className="w-3 h-3 rounded-full bg-[#22C55E]" />
                    </div>
                    <span className="text-xs text-[#CBD5E1] font-mono">repovision.ai/analysis</span>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { label: "Risk Score", value: "67", unit: "/100", color: "#EF4444", icon: AlertTriangle },
                      { label: "Complexity", value: "74", unit: "/100", color: "#F59E0B", icon: Layers },
                      { label: "Success Probability", value: "82", unit: "%", color: "#22C55E", icon: Target },
                      { label: "Migration Effort", value: "8–12", unit: "wks", color: "#3B82F6", icon: Clock },
                    ].map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="relative p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] group hover:border-white/[0.12] transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <metric.icon className="w-4 h-4" style={{ color: metric.color }} />
                          <span className="text-xs text-[#CBD5E1]">{metric.label}</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold" style={{ color: metric.color }}>
                            {metric.value}
                          </span>
                          <span className="text-sm text-[#CBD5E1]">{metric.unit}</span>
                        </div>
                        <div className="mt-2 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${parseInt(metric.value) || 70}%` }}
                            transition={{ delay: 0.8 + i * 0.1, duration: 1 }}
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${metric.color}88, ${metric.color})` }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mini Chart */}
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-[#CBD5E1]">Migration Timeline</span>
                      <span className="text-xs text-[#3B82F6]">4 phases</span>
                    </div>
                    <div className="flex items-end gap-1.5 h-16">
                      {[40, 65, 85, 55, 90, 70, 95, 60, 80, 75].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
                          className="flex-1 rounded-sm bg-gradient-to-t from-[#3B82F6]/40 to-[#8B5CF6]/80"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TRUST ─── */}
      <section className="relative z-10 py-12 border-y border-white/[0.04] bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-6">
            {[
              { icon: Brain, label: "AI Powered" },
              { icon: FolderGit2, label: "GitHub Ready" },
              { icon: GitBranch, label: "GitLab Ready" },
              { icon: Shield, label: "Enterprise Grade" },
              { icon: Cpu, label: "Architecture Intelligence" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-2.5 text-[#CBD5E1] hover:text-white transition-colors group"
              >
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:border-[#3B82F6]/30 group-hover:bg-[#3B82F6]/5 transition-all">
                  <item.icon className="w-4 h-4 text-[#3B82F6]" />
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <SectionBadge>Platform Capabilities</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Everything You Need For{" "}
              <GradientText>Architecture Decisions</GradientText>
            </h2>
            <p className="text-[#CBD5E1] text-lg max-w-2xl mx-auto">
              From repository scanning to migration roadmaps — every tool your engineering team needs to de-risk technology changes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "Repository Analysis",
                desc: "Deep-scan your codebase structure, dependencies, patterns, and technical debt indicators across every service and module.",
                gradient: "from-[#3B82F6] to-[#2563EB]",
              },
              {
                icon: Brain,
                title: "Architecture Intelligence",
                desc: "AI-powered understanding of your system topology, coupling metrics, and architectural boundaries at enterprise scale.",
                gradient: "from-[#8B5CF6] to-[#7C3AED]",
              },
              {
                icon: AlertTriangle,
                title: "Risk Prediction",
                desc: "Predict migration risks before writing a single line of code. Identify blockers, breaking changes, and failure points early.",
                gradient: "from-[#EF4444] to-[#DC2626]",
              },
              {
                icon: Clock,
                title: "Engineering Effort Estimation",
                desc: "Accurate effort forecasts based on codebase complexity, team velocity patterns, and historical migration benchmarks.",
                gradient: "from-[#F59E0B] to-[#D97706]",
              },
              {
                icon: Map,
                title: "Migration Roadmap",
                desc: "Phased migration plans with milestones, dependencies, rollback strategies, and team allocation recommendations.",
                gradient: "from-[#22C55E] to-[#16A34A]",
              },
              {
                icon: Lightbulb,
                title: "AI Recommendations",
                desc: "Actionable, context-aware suggestions tailored to your stack, team size, and business constraints for optimal outcomes.",
                gradient: "from-[#06B6D4] to-[#0891B2]",
              },
            ].map((feature, i) => (
              <PremiumCard key={feature.title} className="p-6 lg:p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-[#CBD5E1] text-sm leading-relaxed">{feature.desc}</p>
                  <button
  onClick={() => {
    const links = {
      "Repository Analysis": "https://en.wikipedia.org/wiki/Static_program_analysis",
      "Architecture Intelligence": "https://martinfowler.com/architecture/",
      "Risk Prediction": "https://en.wikipedia.org/wiki/Risk_management",
      "Engineering Effort Estimation": "https://en.wikipedia.org/wiki/Software_development_effort_estimation",
      "Migration Roadmap": "https://aws.amazon.com/cloud-migration/",
      "AI Recommendations": "https://en.wikipedia.org/wiki/Recommender_system"
    };

    window.open(links[feature.title], "_blank");
  }}
  className="mt-5 flex items-center gap-1 text-sm text-[#3B82F6] hover:text-[#60A5FA] transition-colors"
>
  Learn more
  <ArrowUpRight className="w-4 h-4" />
</button>
                </motion.div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <GlowOrb className="w-[400px] h-[400px] top-0 left-1/2 -translate-x-1/2" color="purple" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <SectionBadge>Simple Process</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              How <GradientText>RepoVision AI</GradientText> Works
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#3B82F6]/0 via-[#3B82F6]/40 to-[#8B5CF6]/0" />

            {[
              { step: "01", icon: Upload, title: "Upload Repository", desc: "Connect your GitHub or GitLab repo with one click. We analyze structure instantly." },
              { step: "02", icon: GitBranch, title: "Select Migration", desc: "Choose a preset migration or define a custom technology transition scenario." },
              { step: "03", icon: Brain, title: "AI Analysis", desc: "Our engine scans patterns, dependencies, and architecture to model the full impact." },
              { step: "04", icon: Map, title: "Generate Roadmap", desc: "Receive a detailed migration plan with phases, risks, and effort estimates." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto w-16 h-16 mb-6">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] opacity-20 blur-lg" />
                  <div className="relative w-full h-full rounded-2xl bg-[#0B1220] border border-white/[0.08] flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-[#3B82F6]" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <span className="text-xs font-mono text-[#3B82F6] mb-2 block">{item.step}</span>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LIVE ANALYSIS ─── */}
      <section id="analysis" className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <SectionBadge>Live Analysis</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Simulate Your <GradientText>Migration Impact</GradientText>
            </h2>
            <p className="text-[#CBD5E1] text-lg">
              Enter your repository details and let AI predict the full architecture impact.
            </p>
          </div>

          <PremiumCard hover={false} className="p-8 lg:p-10">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#CBD5E1] mb-2">
                  Repository URL
                </label>
                <div className="relative">
                  <FolderGit2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#CBD5E1]" />
                  <input
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/your-org/your-repo"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-[#CBD5E1]/50 focus:outline-none focus:border-[#3B82F6]/50 focus:ring-1 focus:ring-[#3B82F6]/30 transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#CBD5E1] mb-2">
                    Current Technology
                  </label>
                  <input
                    type="text"
                    value={currentTech}
                    onChange={(e) => setCurrentTech(e.target.value)}
                    placeholder="e.g. MongoDB, Express, React"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-[#CBD5E1]/50 focus:outline-none focus:border-[#3B82F6]/50 focus:ring-1 focus:ring-[#3B82F6]/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#CBD5E1] mb-2">
                    Target Technology
                  </label>
                  <input
                    type="text"
                    value={targetTech}
                    onChange={(e) => setTargetTech(e.target.value)}
                    placeholder="e.g. PostgreSQL, Fastify, Next.js"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-[#CBD5E1]/50 focus:outline-none focus:border-[#3B82F6]/50 focus:ring-1 focus:ring-[#3B82F6]/30 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#CBD5E1] mb-2">
                  Custom Scenario <span className="text-[#CBD5E1]/50">(optional)</span>
                </label>
                <textarea
                  value={customScenario}
                  onChange={(e) => setCustomScenario(e.target.value)}
                  placeholder="Describe any specific constraints, timeline, or migration requirements..."
                  rows={3}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-[#CBD5E1]/50 focus:outline-none focus:border-[#3B82F6]/50 focus:ring-1 focus:ring-[#3B82F6]/30 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#CBD5E1] mb-3">
                  Quick Presets
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => applyPreset(preset)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        currentTech === preset.from && targetTech === preset.to
                          ? "bg-[#3B82F6]/20 border-[#3B82F6]/50 text-[#3B82F6]"
                          : "bg-white/[0.03] border-white/[0.08] text-[#CBD5E1] hover:border-[#3B82F6]/30 hover:text-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!repoUrl.trim()}
                className="relative w-full py-4 rounded-xl font-semibold text-white overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#8B5CF6] bg-[length:200%_100%] group-hover:animate-[shimmer_2s_infinite]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  <Zap className="w-5 h-5" />
                  Analyze Impact
                </span>
              </button>
            </div>
          </PremiumCard>
        </div>
      </section>

      {/* ─── MIGRATION ROADMAP ─── */}
      <section id="roadmap" className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <SectionBadge>Strategic Planning</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Migration <GradientText>Roadmap</GradientText>
            </h2>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent -translate-y-1/2" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  phase: "Phase 1",
                  title: "Assessment",
                  desc: "Audit codebase, map dependencies, identify risks, and establish migration baseline metrics.",
                  icon: Search,
                  color: "#3B82F6",
                  milestones: ["Code audit", "Dependency map", "Risk register"],
                },
                {
                  phase: "Phase 2",
                  title: "Migration",
                  desc: "Execute phased data and code migration with parallel validation and rollback checkpoints.",
                  icon: Database,
                  color: "#8B5CF6",
                  milestones: ["Schema design", "Data migration", "Code refactor"],
                },
                {
                  phase: "Phase 3",
                  title: "Testing",
                  desc: "Comprehensive integration testing, performance benchmarking, and regression validation.",
                  icon: Shield,
                  color: "#F59E0B",
                  milestones: ["Integration tests", "Load testing", "QA sign-off"],
                },
                {
                  phase: "Phase 4",
                  title: "Deployment",
                  desc: "Staged rollout with monitoring, feature flags, and instant rollback capabilities.",
                  icon: Server,
                  color: "#22C55E",
                  milestones: ["Canary deploy", "Monitoring", "Full cutover"],
                },
              ].map((phase, i) => (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                >
                  <PremiumCard className="p-6 h-full">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `${phase.color}15`, border: `1px solid ${phase.color}30` }}
                    >
                      <phase.icon className="w-5 h-5" style={{ color: phase.color }} />
                    </div>
                    <span className="text-xs font-mono mb-1 block" style={{ color: phase.color }}>
                      {phase.phase}
                    </span>
                    <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                    <p className="text-sm text-[#CBD5E1] mb-4 leading-relaxed">{phase.desc}</p>
                    <div className="space-y-2 pt-4 border-t border-white/[0.06]">
                      {phase.milestones.map((m) => (
                        <div key={m} className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                          <GitCommit className="w-3 h-3" style={{ color: phase.color }} />
                          {m}
                        </div>
                      ))}
                    </div>
                  </PremiumCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATISTICS ─── */}
      <section className="relative z-10 py-24 lg:py-32 px-6 lg:px-8 border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { end: 50, suffix: "K+", label: "Repositories Analyzed" },
              { end: 95, suffix: "%", label: "Prediction Accuracy" },
              { end: 120, suffix: "K+", label: "Architecture Decisions" },
              { end: 99.9, suffix: "%", label: "Availability", decimal: true },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl lg:text-5xl font-bold mb-2">
                  <GradientText>
                    {stat.decimal ? (
                      <>
                        <AnimatedCounter end={99} suffix="" />.
                        <AnimatedCounter end={9} suffix={stat.suffix} />
                      </>
                    ) : (
                      <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                    )}
                  </GradientText>
                </p>
                <p className="text-[#CBD5E1] text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <SectionBadge>Customer Stories</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Trusted by <GradientText>Engineering Leaders</GradientText>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <PremiumCard className="p-6 lg:p-8 h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[#CBD5E1] text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-xs font-bold">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-[#CBD5E1]">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </PremiumCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <SectionBadge>FAQ</SectionBadge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently Asked <GradientText>Questions</GradientText>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <PremiumCard key={i} hover={false} className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
                >
                  <span className="font-medium pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-[#CBD5E1] shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 lg:px-6 pb-5 lg:pb-6 text-sm text-[#CBD5E1] leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING (anchor for nav) ─── */}
      <section id="pricing" className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <SectionBadge>Pricing</SectionBadge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Simple, <GradientText>Transparent</GradientText> Pricing
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Starter", price: "Free", desc: "For individual developers", features: ["5 analyses/month", "Basic risk report", "GitHub integration", "Community support"] },
              { name: "Team", price: "$49", period: "/seat/mo", desc: "For growing engineering teams", features: ["Unlimited analyses", "Full impact dashboard", "Migration roadmaps", "Priority AI processing", "Team collaboration"], popular: true },
              { name: "Enterprise", price: "Custom", desc: "For large organizations", features: ["Everything in Team", "On-premise deployment", "Custom SLAs", "Dedicated support", "SSO & audit logs"] },
            ].map((plan) => (
              <PremiumCard
                key={plan.name}
                className={`p-6 lg:p-8 ${plan.popular ? "border-[#3B82F6]/30 shadow-[0_0_40px_rgba(59,130,246,0.15)]" : ""}`}
              >
                {plan.popular && (
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30 mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                <p className="text-sm text-[#CBD5E1] mb-4">{plan.desc}</p>
                <p className="text-3xl font-bold mb-6">
                  {plan.price}
                  {plan.period && <span className="text-sm text-[#CBD5E1] font-normal">{plan.period}</span>}
                </p>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#CBD5E1]">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollTo("#analysis")}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white"
                      : "border border-white/10 text-[#CBD5E1] hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  Get Started
                </button>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="relative z-10 py-24 lg:py-32 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/20 via-[#8B5CF6]/10 to-[#3B82F6]/20" />
            <GlowOrb className="w-[300px] h-[300px] top-0 right-0" color="purple" />
            <div className="absolute inset-0 backdrop-blur-3xl bg-[#0B1220]/60 border border-white/[0.08] rounded-3xl" />
            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                Ready To Predict Your Next{" "}
                <GradientText>Architecture Decision?</GradientText>
              </h2>
              <p className="text-[#CBD5E1] text-lg mb-8 max-w-2xl mx-auto">
                Join 2,400+ engineers who de-risk their technology migrations with AI-powered architecture intelligence.
              </p>
              <button
                onClick={() => scrollTo("#analysis")}
                className="relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden group inline-flex items-center gap-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] blur-xl opacity-40 group-hover:opacity-70 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  Analyze Repository
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="about" className="relative z-10 border-t border-white/[0.06] bg-[#0B1220]/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-semibold">
                  RepoVision <GradientText>AI</GradientText>
                </span>
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6 max-w-sm">
                Predict Architecture Risks Before You Rewrite Your Code. AI-powered software architecture impact simulation for engineering teams.
              </p>
              <div className="flex gap-3">
                {[Share2, Briefcase, FolderGit2, Video].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[#CBD5E1] hover:text-white hover:border-[#3B82F6]/30 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: "Product", links: ["Features", "Analysis", "Roadmap", "Pricing", "Changelog"] },
              { title: "Resources", links: ["Documentation", "API Reference", "Blog", "Case Studies", "Community"] },
              { title: "Company", links: ["About", "Careers", "Press", "Contact", "Partners"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Security", "GDPR", "SOC 2"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-[#CBD5E1] hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#CBD5E1]">
              &copy; {new Date().getFullYear()} RepoVision AI. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
              <Globe className="w-3.5 h-3.5" />
              Built for engineers, by engineers.
            </div>
          </div>
        </div>
      </footer>

      {showVideo && (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999]">
    <div className="relative w-[90%] max-w-5xl">

      <button
        onClick={() => setShowVideo(false)}
        className="absolute -top-12 right-0 text-white text-4xl"
      >
        ×
      </button>

      <iframe
        src="https://player.vimeo.com/video/1202740963?autoplay=1"
        width="100%"
        height="600"
        frameBorder="0"
        allow="autoplay; fullscreen"
        allowFullScreen
        className="rounded-2xl"
      ></iframe>

    </div>
  </div>
)}

      {/* Shimmer keyframe */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
