export const COURSE_CATEGORIES = ["All", "Bridging programme", "Course", "Certification", "Language"];

export const COURSES = [
  {
    id: "un-competency-interview",
    title: "UN Competency-Based Interview Readiness",
    provider: "UN System Staff College",
    category: "Course",
    duration: "3 hours",
    cost: "Free",
    format: "Self-paced",
    skills: ["Stakeholder Engagement", "Reporting"],
    description:
      "Understand how UN panels score competency-based interviews and practise structured answers for the core competencies.",
    link: "https://www.unssc.org",
  },
  {
    id: "mne-fundamentals",
    title: "Monitoring & Evaluation Fundamentals",
    provider: "Coursera · Johns Hopkins",
    category: "Course",
    duration: "8 weeks",
    cost: "Free to audit",
    format: "Online cohort",
    skills: ["Monitoring & Evaluation", "Data Analysis", "Reporting"],
    description:
      "Design indicators, build a results framework and turn field data into reporting that donors and UN agencies trust.",
    link: "https://www.coursera.org",
  },
  {
    id: "sphere-practice",
    title: "Sphere Standards in Practice",
    provider: "Sphere Handbook",
    category: "Certification",
    duration: "12 hours",
    cost: "Free",
    format: "Self-paced",
    skills: ["Programme Management", "Health & Safety"],
    description:
      "The humanitarian sector's reference standard for water, shelter, health and protection. A recognised signal for field roles.",
    link: "https://spherestandards.org",
  },
  {
    id: "data-excel-humanitarian",
    title: "Data Analysis in Excel for Humanitarians",
    provider: "DisasterReady",
    category: "Course",
    duration: "4 weeks",
    cost: "Free",
    format: "Self-paced",
    skills: ["Data Analysis", "Excel Modelling", "Reporting"],
    description:
      "Pivot tables, clean-up workflows and dashboards built around real humanitarian reporting tasks.",
    link: "https://www.disasterready.org",
  },
  {
    id: "power-bi",
    title: "Power BI for Information Management",
    provider: "Microsoft Learn",
    category: "Certification",
    duration: "6 weeks",
    cost: "Free",
    format: "Self-paced",
    skills: ["Data Analysis", "Reporting"],
    description:
      "Model data, build humanitarian dashboards and publish reports. Directly relevant to information management officer roles.",
    link: "https://learn.microsoft.com",
  },
  {
    id: "pmd-pro",
    title: "Project DPro (PMD Pro) Foundation",
    provider: "PM4NGOs",
    category: "Certification",
    duration: "10 weeks",
    cost: "Paid",
    format: "Online exam",
    skills: ["Programme Management", "Budget Tracking", "Project Planning"],
    description:
      "The project management certification most widely recognised across NGOs and UN implementing partners.",
    link: "https://www.pm4ngos.org",
  },
  {
    id: "protection-induction",
    title: "Protection Induction for Field Staff",
    provider: "UNHCR · DisasterReady",
    category: "Course",
    duration: "6 hours",
    cost: "Free",
    format: "Self-paced",
    skills: ["Stakeholder Engagement", "Programme Management"],
    description:
      "Core protection principles, do-no-harm and referral pathways for anyone working with displaced communities.",
    link: "https://www.disasterready.org",
  },
  {
    id: "humanitarian-logistics",
    title: "Humanitarian Logistics Essentials",
    provider: "DisasterReady · WFP",
    category: "Course",
    duration: "6 weeks",
    cost: "Free",
    format: "Self-paced",
    skills: ["Procurement Basics", "Budget Tracking"],
    description:
      "Sourcing, warehousing and distribution under pressure, including procurement controls and pipeline planning.",
    link: "https://www.disasterready.org",
  },
  {
    id: "nursing-bridging",
    title: "Nursing Practice Bridging Programme",
    provider: "International Council of Nurses",
    category: "Bridging programme",
    duration: "16 weeks",
    cost: "Paid",
    format: "Blended",
    skills: ["Clinical Assessment", "Patient Care", "Medical Records"],
    description:
      "For nurses trained abroad: competency top-up, local scope of practice and supervised clinical hours before licensure.",
    link: "https://www.icn.ch",
  },
  {
    id: "teaching-emergencies",
    title: "Teaching in Emergencies",
    provider: "INEE",
    category: "Course",
    duration: "5 weeks",
    cost: "Free",
    format: "Self-paced",
    skills: ["Curriculum Design", "Child Protection", "Inclusive Education"],
    description:
      "Accelerated learning, psychosocial support and safeguarding for teachers working with displaced learners.",
    link: "https://inee.org",
  },
  {
    id: "ielts-prep",
    title: "IELTS Academic Preparation",
    provider: "British Council",
    category: "Language",
    duration: "6 weeks",
    cost: "Paid",
    format: "Online + test",
    skills: ["Reporting"],
    description:
      "Required by many professional registration bodies and UN national professional officer posts.",
    link: "https://www.britishcouncil.org",
  },
  {
    id: "english-workplace",
    title: "English for Professional Workplaces",
    provider: "Coursera",
    category: "Language",
    duration: "8 weeks",
    cost: "Free to audit",
    format: "Online cohort",
    skills: ["Reporting", "Stakeholder Engagement"],
    description:
      "Written and spoken professional English: reports, meetings and interviews in an international organisation.",
    link: "https://www.coursera.org",
  },
  {
    id: "ngo-accounting",
    title: "Accounting for NGOs and Grant Compliance",
    provider: "Humentum",
    category: "Course",
    duration: "6 weeks",
    cost: "Paid",
    format: "Online cohort",
    skills: ["Grants Compliance", "Financial Reporting", "Audit Preparation"],
    description:
      "Donor regulations, restricted fund tracking and audit preparation for finance officers in the sector.",
    link: "https://www.humentum.org",
  },
  {
    id: "structural-assessment",
    title: "Structural Assessment for Shelter Programmes",
    provider: "Shelter Cluster",
    category: "Bridging programme",
    duration: "8 weeks",
    cost: "Free",
    format: "Blended",
    skills: ["Structural Analysis", "Site Supervision", "Health & Safety"],
    description:
      "Assess damage, specify repairs and supervise shelter works to humanitarian quality standards.",
    link: "https://sheltercluster.org",
  },
];

export const PATHWAYS = [
  {
    id: "information-management",
    name: "Information Management Officer",
    sector: "UN agencies & humanitarian clusters",
    agencies: ["UNHCR", "OCHA", "IOM"],
    blurb:
      "Turn field data into decisions: dashboards, reporting products and data quality for a country operation.",
    requirements: [
      { skill: "Data Analysis", level: 4 },
      { skill: "Excel Modelling", level: 4 },
      { skill: "Reporting", level: 4 },
      { skill: "Databases", level: 3 },
      { skill: "Power BI", level: 3 },
      { skill: "Stakeholder Engagement", level: 3 },
    ],
    courseIds: ["data-excel-humanitarian", "power-bi", "mne-fundamentals"],
    certifications: ["Microsoft Power BI Data Analyst", "IM basic training (cluster induction)"],
  },
  {
    id: "programme-management",
    name: "Programme Management Officer",
    sector: "UN agencies & INGOs",
    agencies: ["UNHCR", "WFP", "UNDP"],
    blurb:
      "Run the programme cycle: design, deliver, monitor and report on results for displaced communities.",
    requirements: [
      { skill: "Programme Management", level: 4 },
      { skill: "Stakeholder Engagement", level: 4 },
      { skill: "Monitoring & Evaluation", level: 4 },
      { skill: "Proposal Writing", level: 3 },
      { skill: "Budget Tracking", level: 3 },
      { skill: "Reporting", level: 4 },
    ],
    courseIds: ["pmd-pro", "protection-induction", "mne-fundamentals"],
    certifications: ["Project DPro (PMD Pro)", "Sphere Standards in Practice"],
  },
  {
    id: "monitoring-evaluation",
    name: "Monitoring & Evaluation Officer",
    sector: "UN agencies, donors & research",
    agencies: ["UNICEF", "WFP", "IOM"],
    blurb:
      "Build the evidence base: indicators, surveys, analysis and honest reporting on what changed.",
    requirements: [
      { skill: "Monitoring & Evaluation", level: 4 },
      { skill: "Data Analysis", level: 4 },
      { skill: "Reporting", level: 4 },
      { skill: "Excel Modelling", level: 3 },
      { skill: "Survey Design", level: 3 },
    ],
    courseIds: ["mne-fundamentals", "data-excel-humanitarian", "power-bi"],
    certifications: ["M&E Fundamentals certificate", "Power BI Data Analyst"],
  },
  {
    id: "public-health",
    name: "Public Health / Nursing Officer",
    sector: "Health clusters & UN agencies",
    agencies: ["WHO", "UNHCR", "UNICEF"],
    blurb:
      "Clinical care and public health programming in camps, mobile clinics and host communities.",
    requirements: [
      { skill: "Clinical Assessment", level: 4 },
      { skill: "Patient Care", level: 4 },
      { skill: "Infection Control", level: 4 },
      { skill: "Triage", level: 4 },
      { skill: "Health Education", level: 3 },
      { skill: "Medical Records", level: 3 },
    ],
    courseIds: ["nursing-bridging", "sphere-practice", "english-workplace"],
    certifications: ["Local nursing licence (bridging required)", "Sphere Standards in Practice"],
  },
  {
    id: "education-emergencies",
    name: "Education in Emergencies Officer",
    sector: "Education clusters & UN agencies",
    agencies: ["UNICEF", "UNHCR", "Save the Children"],
    blurb:
      "Keep learning going through displacement: curriculum, teacher support and safeguarding.",
    requirements: [
      { skill: "Curriculum Design", level: 4 },
      { skill: "Classroom Management", level: 4 },
      { skill: "Lesson Planning", level: 4 },
      { skill: "Child Protection", level: 4 },
      { skill: "Inclusive Education", level: 3 },
      { skill: "Assessment & Feedback", level: 3 },
    ],
    courseIds: ["teaching-emergencies", "protection-induction", "english-workplace"],
    certifications: ["INEE EiE minimum standards training", "Local teaching registration"],
  },
  {
    id: "finance-grants",
    name: "Finance & Grants Officer",
    sector: "UN agencies & INGOs",
    agencies: ["UNDP", "WFP", "IOM"],
    blurb:
      "Protect the money and the mission: budgets, donor compliance, reporting and audit readiness.",
    requirements: [
      { skill: "Financial Reporting", level: 4 },
      { skill: "Budgeting", level: 4 },
      { skill: "Grants Compliance", level: 4 },
      { skill: "Audit Preparation", level: 3 },
      { skill: "Excel Modelling", level: 4 },
      { skill: "Procurement Basics", level: 3 },
    ],
    courseIds: ["ngo-accounting", "data-excel-humanitarian", "pmd-pro"],
    certifications: ["CPA / ACCA progression", "Humentum grants compliance certificate"],
  },
  {
    id: "ict-digital",
    name: "ICT & Digital Solutions Officer",
    sector: "UN agencies & digital humanitarian teams",
    agencies: ["UNHCR", "WFP", "OCHA"],
    blurb:
      "Keep field operations connected and build the tools that carry programme data safely.",
    requirements: [
      { skill: "IT Support", level: 4 },
      { skill: "Networking", level: 4 },
      { skill: "Cybersecurity Basics", level: 4 },
      { skill: "Microsoft 365", level: 3 },
      { skill: "Databases", level: 3 },
      { skill: "API Design", level: 3 },
    ],
    courseIds: ["power-bi", "protection-induction", "data-excel-humanitarian"],
    certifications: ["Microsoft 365 Fundamentals", "CompTIA Network+ (or equivalent)"],
  },
];

export function getPathway(pathwayId) {
  return PATHWAYS.find((pathway) => pathway.id === pathwayId) ?? null;
}

export function recommendCourses(pathway, gaps = []) {
  if (!pathway) return [];
  const ids = new Set(pathway.courseIds);
  gaps.forEach((gap) => {
    COURSES.forEach((course) => {
      if (course.skills.some((skill) => skill.toLowerCase() === gap.skill.toLowerCase())) {
        ids.add(course.id);
      }
    });
  });
  return [...ids]
    .map((id) => COURSES.find((course) => course.id === id))
    .filter(Boolean)
    .slice(0, 4);
}