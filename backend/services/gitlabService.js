const axios = require("axios");

const parseRepoUrl = (repoUrl) => {

  const githubMatch =
    repoUrl.match(/github\.com[/:]([^/]+)\/([^/.]+)/i);

  if (githubMatch) {
    return {
      platform: "github",
      owner: githubMatch[1],
      repo: githubMatch[2].replace(/\.git$/, "")
    };
  }

  const gitlabMatch =
    repoUrl.match(/gitlab\.com[/:]([^/]+)\/([^/.]+)/i);

  if (gitlabMatch) {
    return {
      platform: "gitlab",
      owner: gitlabMatch[1],
      repo: gitlabMatch[2].replace(/\.git$/, "")
    };
  }

  return null;
};

const detectStackFromRepo = (repoData, languages = {}) => {
  const stack = new Set();
  const languageEntries = Object.keys(languages);

  if (repoData.language) stack.add(repoData.language);
  languageEntries.slice(0, 5).forEach((lang) => stack.add(lang));

  const topics = repoData.topics || [];
  const topicMap = {
    react: "React",
    nodejs: "Node.js",
    express: "Express",
    mongodb: "MongoDB",
    postgresql: "PostgreSQL",
    typescript: "TypeScript",
    javascript: "JavaScript",
    docker: "Docker",
    kubernetes: "Kubernetes",
    graphql: "GraphQL",
  };

  topics.forEach((topic) => {
    if (topicMap[topic]) stack.add(topicMap[topic]);
  });

  const description = (repoData.description || "").toLowerCase();
  if (description.includes("react")) stack.add("React");
  if (description.includes("node")) stack.add("Node.js");
  if (description.includes("express")) stack.add("Express");
  if (description.includes("mongo")) stack.add("MongoDB");

  if (stack.size === 0) {
    return ["JavaScript", "Node.js", "Express", "MongoDB"];
  }

  return Array.from(stack);
};

const getRepoInfo = async (repoUrl) => {
  try {
    const parsed = parseRepoUrl(repoUrl);
    if (!parsed) {
  throw new Error(
    "Please enter a valid GitHub or GitLab repository URL."
  );
}

if (parsed.platform === "gitlab") {

  const encodedProject =
    encodeURIComponent(`${parsed.owner}/${parsed.repo}`);

  const [repoResponse, languageResponse] = await Promise.all([
  axios.get(
    `https://gitlab.com/api/v4/projects/${encodedProject}`
  ),
  axios.get(
    `https://gitlab.com/api/v4/projects/${encodedProject}/languages`
  ).catch(() => ({ data: {} }))
]);

  const repoData = repoResponse.data;

  const languages = languageResponse.data || {};

const mainLanguage =
  Object.keys(languages).length > 0
    ? Object.keys(languages)[0]
    : "Unknown";
    
let totalFiles = 0;

try {
  const treeResponse = await axios.get(
    `https://gitlab.com/api/v4/projects/${encodedProject}/repository/tree?recursive=true&per_page=1000`
  );

  totalFiles = treeResponse.data.filter(
    (item) => item.type === "blob"
  ).length;
} catch (error) {
  console.log("GitLab file count error:", error.message);
}

  const repository = {
    name: repoData.path_with_namespace,
    stars: repoData.star_count || 0,
    forks: repoData.forks_count || 0,
    mainLanguage: mainLanguage,
    totalFiles,
    url: repoData.web_url,
    description: repoData.description || ""
  };

  const stack = ["GitLab Project"];

  const summary = `
Repository: ${repository.name}
Description: ${repository.description}
Stars: ${repository.stars}
Forks: ${repository.forks}
`;

  return {
    repository,
    stack,
    summary
  };
}

    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "RepoVision-AI",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [repoResponse, languagesResponse] = await Promise.all([
      axios.get(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`, { headers }),
      axios
        .get(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/languages`, { headers })
        .catch(() => ({ data: {} })),
    ]);

    const repoData = repoResponse.data;
    const languages = languagesResponse.data || {};
    const stack = detectStackFromRepo(repoData, languages);

    let totalFiles = 0;
    try {
      const treeResponse = await axios.get(
        `https://api.github.com/repos/${parsed.owner}/${parsed.repo}/git/trees/${repoData.default_branch}?recursive=1`,
        { headers }
      );
      totalFiles = (treeResponse.data.tree || []).filter((item) => item.type === "blob").length;
    } catch {
      totalFiles = Math.max(Math.round((repoData.size || 0) / 2), 0);
    }

    const repository = {
      name: repoData.full_name || `${parsed.owner}/${parsed.repo}`,
      stars: repoData.stargazers_count || 0,
      forks: repoData.forks_count || 0,
      mainLanguage: repoData.language || "Unknown",
      totalFiles,
      url: repoData.html_url || repoUrl,
      description: repoData.description || "",
    };

    const summary = `
Repository: ${repository.name}
Description: ${repository.description || "N/A"}
Stars: ${repository.stars}
Forks: ${repository.forks}
Primary Language: ${repository.mainLanguage}
Estimated Files: ${repository.totalFiles}
Detected Stack: ${stack.join(", ")}
`;

    return { repository, stack, summary };
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Repository analysis failed. Check the URL and try again."
    );
  }
};

module.exports = { getRepoInfo };
