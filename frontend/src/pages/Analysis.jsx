import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Brain,
  CheckCircle2,
  GitBranch,
  Layers,
  Search,
  Sparkles,
  AlertTriangle,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import { analyzeRepository } from "../services/api";

const LOADING_STEPS = [
  { icon: Search, label: "Scanning repository" },
  { icon: GitBranch, label: "Analyzing dependencies" },
  { icon: Layers, label: "Detecting architecture" },
  { icon: Brain, label: "Generating recommendations" },
];

const STORAGE_KEY = "repovision_analysis_result";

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

export default function Analysis() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  const formData = location.state || JSON.parse(sessionStorage.getItem("repovision_analysis_form") || "null");

  useEffect(() => {
    if (!formData?.repoUrl) {
      navigate("/", { replace: true });
      return;
    }

    sessionStorage.setItem("repovision_analysis_form", JSON.stringify(formData));

    let stepTimer;
    let progressTimer;
    let cancelled = false;

    const runAnalysis = async () => {
      setError("");
      setActiveStep(0);
      setProgress(8);

      stepTimer = setInterval(() => {
        setActiveStep((prev) => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
      }, 2200);

      progressTimer = setInterval(() => {
        setProgress((prev) => (prev < 92 ? prev + 2 : prev));
      }, 500);

      try {
        const result = await analyzeRepository({
          repoUrl: formData.repoUrl,
          currentTech: formData.currentTech,
          targetTech: formData.targetTech,
          customScenario: formData.customScenario,
        });

        if (cancelled) return;

        clearInterval(stepTimer);
        clearInterval(progressTimer);
        setActiveStep(LOADING_STEPS.length - 1);
        setProgress(100);

        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));

        setTimeout(() => {
          navigate("/dashboard", { state: result, replace: true });
        }, 700);
      } catch (err) {
        if (cancelled) return;
        clearInterval(stepTimer);
        clearInterval(progressTimer);
        setError(err.message || "Analysis failed. Please try again.");
      }
    };

    runAnalysis();

    return () => {
      cancelled = true;
      clearInterval(stepTimer);
      clearInterval(progressTimer);
    };
  }, [formData, navigate, retryKey]);

  const handleRetry = () => {
    setRetryKey((prev) => prev + 1);
  };

  if (!formData?.repoUrl) {
    return null;
  }

  return (
    <div className="relative min-h-screen bg-[#050816] text-white overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <GlowOrb className="w-[500px] h-[500px] top-20 -left-32" color="blue" />
        <GlowOrb className="w-[450px] h-[450px] bottom-20 -right-32" color="purple" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-16">
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 flex items-center gap-2 text-sm text-[#CBD5E1] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 backdrop-blur-sm text-sm text-[#3B82F6] font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              AI Analysis in Progress
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Analyzing{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
                Repository Architecture
              </span>
            </h1>
            <p className="text-[#CBD5E1] text-sm sm:text-base break-all">
              {formData.repoUrl}
            </p>
          </div>

          <div className="relative rounded-2xl border border-white/[0.06] bg-[#0B1220]/80 backdrop-blur-xl p-8 sm:p-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/[0.04] via-transparent to-[#8B5CF6]/[0.04]" />

            <div className="relative z-10">
              {!error ? (
                <>
                  <div className="flex justify-center mb-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center shadow-lg shadow-[#3B82F6]/30"
                    >
                      <Activity className="w-9 h-9 text-white" />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] blur-xl opacity-40" />
                    </motion.div>
                  </div>

                  <div className="mb-8">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="text-[#CBD5E1]">Processing</span>
                      <span className="text-[#3B82F6] font-medium">{progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                      {LOADING_STEPS.map((step, index) => {
                        const Icon = step.icon;
                        const isComplete = index < activeStep;
                        const isActive = index === activeStep;

                        return (
                          <motion.div
                            key={step.label}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.08 }}
                            className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                              isActive
                                ? "border-[#3B82F6]/40 bg-[#3B82F6]/10"
                                : isComplete
                                  ? "border-[#22C55E]/20 bg-[#22C55E]/5"
                                  : "border-white/[0.06] bg-white/[0.02]"
                            }`}
                          >
                            <div
                              className={`p-2.5 rounded-lg ${
                                isActive
                                  ? "bg-[#3B82F6]/20 text-[#3B82F6]"
                                  : isComplete
                                    ? "bg-[#22C55E]/15 text-[#22C55E]"
                                    : "bg-white/[0.04] text-[#CBD5E1]"
                              }`}
                            >
                              {isComplete ? (
                                <CheckCircle2 className="w-5 h-5" />
                              ) : (
                                <Icon className="w-5 h-5" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium">{step.label}</p>
                              {isActive && (
                                <motion.div
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: [0.4, 1, 0.4] }}
                                  transition={{ duration: 1.5, repeat: Infinity }}
                                  className="text-xs text-[#CBD5E1] mt-1"
                                >
                                  Running deep analysis...
                                </motion.div>
                              )}
                            </div>
                            {isActive && (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-[#3B82F6]/30 border-t-[#3B82F6] rounded-full"
                              />
                            )}
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="h-16 rounded-xl bg-white/[0.03] border border-white/[0.06] animate-pulse"
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#EF4444]/10 border border-[#EF4444]/20 mb-6">
                    <AlertTriangle className="w-8 h-8 text-[#EF4444]" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">Analysis Failed</h2>
                  <p className="text-[#CBD5E1] text-sm mb-8 max-w-md mx-auto">{error}</p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleRetry}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-sm font-medium"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Retry Analysis
                    </button>
                    <button
                      onClick={() => navigate("/")}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.08] bg-white/[0.03] text-sm text-[#CBD5E1] hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Home
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
