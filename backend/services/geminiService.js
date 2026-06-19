const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const buildScenario = ({ currentTech, targetTech, customScenario }) => {
  const parts = [];

  if (currentTech) parts.push(`Current Technology: ${currentTech}`);
  if (targetTech) parts.push(`Target Technology: ${targetTech}`);
  if (customScenario) parts.push(`Custom Scenario: ${customScenario}`);

  return parts.length ? parts.join("\n") : "General architecture migration analysis";
};

const generatePrediction = async (repoSummary, migrationContext) => {
  const scenario = buildScenario(migrationContext);

  const prompt = `
You are a senior software architect analyzing a repository migration.

Repository:
${repoSummary}

Migration Context:
${scenario}

IMPORTANT:
Return ONLY a raw JSON object.
Do NOT use markdown.
Do NOT use \`\`\`json.
Do NOT explain anything outside JSON.

Format:
{
  "riskScore": 67,
  "riskLevel": "Medium-High",
  "complexity": 74,
  "effort": "8-12 weeks",
  "successProbability": 82,
  "overview": "Short overview of the migration impact",
  "detailedAnalysis": "Detailed paragraph about the migration",
  "recommendations": [
    { "title": "Recommendation title", "description": "Recommendation detail" }
  ],
  "architectureInsights": [
    { "title": "Insight title", "description": "Insight detail" }
  ],
  "affectedComponents": [
    { "name": "Database Layer", "impact": "Critical", "files": 47, "risk": 85 }
  ],
  "risks": ["Risk 1", "Risk 2"],
  "challenges": ["Challenge 1", "Challenge 2"],
  "migrationRoadmap": [
    { "phase": "Phase 1", "title": "Assessment", "description": "Audit and plan", "duration": "2 weeks", "status": "pending" }
  ],
  "charts": {
    "techDistribution": [
      { "name": "Frontend", "value": 35 }
    ],
    "riskByModule": [
      { "name": "Database", "risk": 85 }
    ],
    "migrationTimeline": [
      { "week": "Week 1", "progress": 10, "effort": 20 }
    ],
    "complexityAnalysis": [
      { "phase": "Planning", "complexity": 30 }
    ]
  },
  "outcome": "Expected final outcome"
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
};

module.exports = { generatePrediction };
