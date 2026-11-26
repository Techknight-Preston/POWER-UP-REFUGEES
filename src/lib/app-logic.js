import { TRACKS } from "@/lib/assessment-data";
import { getPathway, recommendCourses } from "@/lib/pathways";

export function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function profileCompletion(user) {
  const profile = user?.profile ?? {};
  const items = [
    { label: "Personal details", done: Boolean(profile.fullName && profile.location) },
    { label: "Professional title", done: Boolean(profile.title) },
    { label: "Professional summary", done: (profile.summary ?? "").length > 40 },
    { label: "Education history", done: (profile.education ?? []).length > 0 },
    { label: "Work experience", done: (profile.experience ?? []).length > 0 },
    { label: "Skills listed", done: (profile.skills ?? []).length >= 3 },
    { label: "Languages", done: (profile.languages ?? []).length > 0 },
    { label: "Target pathway", done: Boolean(profile.targetPathway) },
  ];
  const completed = items.filter((item) => item.done).length;
  return {
    percent: Math.round((completed / items.length) * 100),
    completed,
    total: items.length,
    items,
  };
}

export function demonstratedSkills(results = []) {
  const map = new Map();
  results.forEach((result) => {
    const track = TRACKS.find((item) => item.id === result.trackId);
    if (!track) return;
    const level =
      result.score >= 85 ? 5 : result.score >= 70 ? 4 : result.score >= 55 ? 3 : 2;
    track.skills.forEach((skill) => {
      const existing = map.get(skill);
      if (!existing || existing.level < level) {
        map.set(skill, { name: skill, level, score: result.score, trackId: track.id });
      }
    });
  });
  return [...map.values()];
}

export function averageScore(results = []) {
  if (!results.length) return 0;
  return Math.round(results.reduce((sum, result) => sum + result.score, 0) / results.length);
}

export function credentialStats(credentials = []) {
  return {
    total: credentials.length,
    verified: credentials.filter((item) => item.status === "verified").length,
    inReview: credentials.filter((item) => item.status === "in_review").length,
    submitted: credentials.filter((item) => item.status === "submitted").length,
    needsInfo: credentials.filter((item) => item.status === "needs_info").length,
  };
}

export function gapAnalysis(pathwayId, user, results) {
  const pathway = getPathway(pathwayId);
  if (!pathway) return null;

  const pool = new Map();
  (user?.profile?.skills ?? []).forEach((skill) => {
    pool.set(skill.toLowerCase(), { name: skill, level: 3 });
  });
  demonstratedSkills(results).forEach((skill) => {
    const key = skill.name.toLowerCase();
    const existing = pool.get(key);
    if (!existing || existing.level < skill.level) pool.set(key, skill);
  });

  const existing = [];
  const gaps = [];
  pathway.requirements.forEach((requirement) => {
    const found = pool.get(requirement.skill.toLowerCase());
    if (found && found.level >= requirement.level) {
      existing.push({ ...requirement, level: found.level });
    } else {
      gaps.push({ ...requirement, level: found?.level ?? 0 });
    }
  });

  return {
    pathway,
    existing,
    gaps,
    progress: Math.round((existing.length / pathway.requirements.length) * 100),
    radar: pathway.requirements.map((requirement) => {
      const found = pool.get(requirement.skill.toLowerCase());
      return {
        label: requirement.skill,
        you: found?.level ?? 0,
        required: requirement.level,
      };
    }),
    courses: recommendCourses(pathway, gaps),
    certifications: pathway.certifications,
  };
}

export function scoreLabel(score) {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Strong";
  if (score >= 55) return "Developing";
  return "Needs practice";
}