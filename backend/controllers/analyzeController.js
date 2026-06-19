const { getRepoInfo } = require("../services/gitlabService");
const { generatePrediction } = require("../services/geminiService");

const normalizeAnalysis = (parsed, stack) => {
  const riskScore =
    typeof parsed.riskScore === "number"
      ? parsed.riskScore
      : typeof parsed.complexity === "number"
        ? parsed.complexity
        : 50;

  const recommendations = Array.isArray(parsed.recommendations)
    ? parsed.recommendations.map((item, index) =>
        typeof item === "string"
          ? { title: `Recommendation ${index + 1}`, description: item }
          : item
      )
    : parsed.recommendation
      ? [{ title: "Primary Recommendation", description: parsed.recommendation }]
      : [];

  const architectureInsights = Array.isArray(parsed.architectureInsights)
    ? parsed.architectureInsights.map((item, index) =>
        typeof item === "string"
          ? { title: `Insight ${index + 1}`, description: item }
          : item
      )
    : [];

  const affectedComponents = Array.isArray(parsed.affectedComponents)
    ? parsed.affectedComponents.map((item, index) =>
        typeof item === "string"
          ? { name: item, impact: "Medium", files: 0, risk: 50 }
          : item
      )
    : [];

  const migrationRoadmap = Array.isArray(parsed.migrationRoadmap)
    ? parsed.migrationRoadmap
    : [
        {
          phase: "Phase 1",
          title: "Assessment",
          description: "Audit codebase and define migration strategy",
          duration: "2 weeks",
          status: "pending",
        },
        {
          phase: "Phase 2",
          title: "Migration",
          description: "Execute phased migration with validation",
          duration: "4-6 weeks",
          status: "pending",
        },
        {
          phase: "Phase 3",
          title: "Testing",
          description: "Integration testing and performance validation",
          duration: "2 weeks",
          status: "pending",
        },
        {
          phase: "Phase 4",
          title: "Deployment",
          description: "Staged rollout and monitoring",
          duration: "1-2 weeks",
          status: "pending",
        },
      ];

  const charts = parsed.charts || {};

  const techDistribution =
    Array.isArray(charts.techDistribution) && charts.techDistribution.length
      ? charts.techDistribution
      : stack.map((name, index) => ({ name, value: Math.max(100 - index * 15, 10) }));

  const riskByModule =
    Array.isArray(charts.riskByModule) && charts.riskByModule.length
      ? charts.riskByModule
      : affectedComponents.map((item) => ({
          name: item.name,
          risk: item.risk || 50,
        }));

  const migrationTimeline =
    Array.isArray(charts.migrationTimeline) && charts.migrationTimeline.length
      ? charts.migrationTimeline
      : [
          { week: "Week 1", progress: 10, effort: 15 },
          { week: "Week 2", progress: 25, effort: 25 },
          { week: "Week 4", progress: 50, effort: 40 },
          { week: "Week 6", progress: 75, effort: 55 },
          { week: "Week 8", progress: 100, effort: 70 },
        ];

  const complexityAnalysis =
    Array.isArray(charts.complexityAnalysis) && charts.complexityAnalysis.length
      ? charts.complexityAnalysis
      : migrationRoadmap.map((phase, index) => ({
          phase: phase.title || `Phase ${index + 1}`,
          complexity: Math.min(30 + index * 20, 95),
        }));

  return {
    riskScore,
    riskLevel: parsed.riskLevel || parsed.risk || "Medium",
    complexity: parsed.complexity || riskScore,
    effort: parsed.effort || "Unknown",
    successProbability: parsed.successProbability || 75,
    overview: parsed.overview || parsed.analysis || "",
    detailedAnalysis: parsed.detailedAnalysis || parsed.analysis || parsed.outcome || "",
    recommendations,
    architectureInsights,
    affectedComponents,
    risks: parsed.risks || [],
    challenges: parsed.challenges || [],
    migrationRoadmap,
    charts: {
      techDistribution,
      riskByModule,
      migrationTimeline,
      complexityAnalysis,
    },
    outcome: parsed.outcome || "",
  };
};

const analyzeRepo = async (req, res) => {
  try {
    const { repoUrl, currentTech, targetTech, customScenario, scenario } = req.body;

    if (!repoUrl) {
      return res.status(400).json({
        success: false,
        message: "Repository URL is required",
      });
    }

    const repoData = await getRepoInfo(repoUrl);

    const migrationContext = {
      currentTech: currentTech || "",
      targetTech: targetTech || "",
      customScenario: customScenario || scenario || "",
    };

    const result = await generatePrediction(repoData.summary, migrationContext);

    let parsed;

    try {
      parsed = JSON.parse(result);
    } catch {
      parsed = {
        riskLevel: "Unknown",
        complexity: 0,
        effort: "Unknown",
        detailedAnalysis: result,
      };
    }

    const analysis = normalizeAnalysis(parsed, repoData.stack);

    res.json({
      success: true,
      repository: repoData.repository,
      stack: repoData.stack,
      migration: {
        currentTech: migrationContext.currentTech,
        targetTech: migrationContext.targetTech,
        customScenario: migrationContext.customScenario,
      },
      analysis,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { analyzeRepo };
