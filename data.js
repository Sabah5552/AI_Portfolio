// ─────────────────────────────────────────────────────────────
//  All the content that changes lives here.
//  To add a project: copy one block in PROJECTS, edit it, save.
// ─────────────────────────────────────────────────────────────

const PROFILE = {
  name: "Sabah Azrin",
  surname: "Karim",
  role: "AI & Data Science · UI/UX",
  location: "Dhaka · open to relocate",
  timeZone: "Asia/Dhaka",
  email: "sabahkarim345@gmail.com",
  photo: "images/sabah.jpg",       // leave "" to show initials
  cv: "Sabah_Azrin_Karim_CV.pdf",   // leave "" to hide the button
  github: "https://github.com/Sabah5552",
  linkedin: "https://www.linkedin.com/in/sabah-azrin-karim-387bb4215",
};

const PROJECTS = [
  {
    year: "2026",
    title: "Dengue Early Warning System",
    summary: "Forecasts next month's dengue alert level for 8 regions. Warned of 74% of rising outbreaks a month ahead, with SHAP explaining every alert.",
    tags: ["XGBoost", "SHAP", "Streamlit", "Time series"],
    kind: "Supervised ML · Public health",
    live: "https://dengue-early-warning-bd.streamlit.app",
    code: "https://github.com/Sabah5552/Dengue_Early_Warning_Bangladesh",
  },
  {
    year: "2025",
    title: "Lie Detector AI",
    summary: "Bachelor thesis on multimodal (video, voice, text) deception detection. I designed the interface and testing, then rebuilt it with my own explainable text model: 88.8% on unseen data.",
    tags: ["UI/UX", "NLP", "Explainable AI", "JavaScript"],
    kind: "Thesis · Design + NLP",
    live: "https://sabah5552.github.io/Lie_Detector_AI/",
    code: "https://github.com/Sabah5552/Lie_Detector_AI",
  },
  {
    year: "2025",
    title: "AI Food-Ordering Agent",
    summary: "Research-internship agent on Telegram that takes an order end to end: map-checked addresses, real-distance delivery fees and an AI vision check of payment receipts.",
    tags: ["Python", "Hugging Face", "OpenStreetMap", "Railway"],
    kind: "Agentic AI · Internship",
    live: "https://sabahkarim345.wixsite.com/clicklaunch",
    code: "https://github.com/Sabah5552/Telegram-customer-service-bot",
  },
  {
    year: "",
    title: "Air Pollution Pattern Analysis",
    summary: "Clustered 64 districts on PM2.5, PM10 and climate data. Two methods agreed on all 64; the most polluted districts were outside the capital.",
    tags: ["K-Means", "PCA", "scikit-learn"],
    kind: "Unsupervised ML",
    live: "",
    code: "https://github.com/Sabah5552/Bangladesh_Air_Pollution",
  },
  {
    year: "",
    title: "Heart Disease Prediction",
    summary: "Clinical-data classifier that caught 93% of heart-disease patients (ROC-AUC 0.96), compared against Random Forest and Decision Tree.",
    tags: ["Logistic Regression", "scikit-learn"],
    kind: "Supervised ML · Health",
    live: "",
    code: "https://github.com/Sabah5552/Heart_Disease_Prediction",
  },
  {
    year: "Now",
    title: "Road Damage Detection",
    summary: "Building a local road-damage dataset and training a YOLO detector for potholes and patched surfaces that existing benchmarks underrepresent.",
    tags: ["YOLO", "PyTorch", "OpenCV"],
    kind: "Computer vision · In progress",
    live: "",
    code: "",
  },
];

const EXPERIENCE = [
  { when: "2026 — now", title: "Mathematics Instructor & Front-End Associate", org: "Mentors · Dhaka, Bangladesh",
    text: "Teaching ~100 students; building attendance and exam features for the Mentors learning app." },
  { when: "2025 — 2026", title: "AI Research Intern", org: "Taylor's University · Kuala Lumpur, Malaysia",
    text: "Researched agentic AI under Prof. Dr. Noor Zaman Jhanjhi and shipped it as a deployed Telegram assistant." },
  { when: "2025", title: "Social Media Data Analyst Intern", org: "Reform Digital · Kuala Lumpur, Malaysia",
    text: "Analysed engagement data to find what drives reach, and turned it into content recommendations." },
];

const EDUCATION = [
  { when: "2023 — 2026", title: "BSc (Hons) Computer Science, specialising in AI", org: "Taylor's University × UWE Bristol · Malaysia & UK",
    text: "Dual award. Minor in Creative Media Design. Thesis on multimodal lie detection. Dean's List (3 semesters), Excellence Scholarship." },
  { when: "2020 — 2022", title: "Computer Science and Technology", org: "Beijing Institute of Technology · Beijing, China",
    text: "Two years of CS in Beijing, then transferred 32 credits to Taylor's. Partial scholarship." },
  { when: "2017 — 2020", title: "International Baccalaureate (IB) Diploma", org: "Beijing No. 55 High School · Beijing, China",
    text: "Completed the IB Diploma with 37/45." },
];

const JOURNEY = [
  { city: "Dhaka", country: "Bangladesh", years: "Home", coords: "23.81° N, 90.41° E" },
  { city: "Beijing", country: "China", years: "2017 — 2022", coords: "39.90° N, 116.40° E" },
  { city: "Kuala Lumpur", country: "Malaysia", years: "2023 — 2026", coords: "3.14° N, 101.69° E" },
];

const SKILLS = [
  { group: "Machine learning", items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "XGBoost", "Hugging Face"] },
  { group: "Data", items: ["Python", "pandas", "NumPy", "SQL", "Matplotlib", "Plotly"] },
  { group: "Explainability", items: ["SHAP", "Feature analysis", "Model evaluation"] },
  { group: "Build & deploy", items: ["FastAPI", "Flask", "Streamlit", "Docker", "Git", "Railway"] },
  { group: "Web", items: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"] },
  { group: "Design", items: ["UI/UX", "Usability testing", "Photoshop", "Illustrator", "InDesign"] },
];

const LEADERSHIP = [
  { title: "Director of Member Development", org: "Taylor's International Student Society",
    text: "Led member engagement for a multicultural community of international students." },
  { title: "Assistant Director (PR)", org: "Unibuddy",
    text: "Guided 100+ prospective international students on choosing a university and moving abroad." },
  { title: "Risers Ambassador", org: "Taylor's College",
    text: "Mentored 200 secondary-school students through their move to college." },
];

const HONOURS = [
  { title: "Dean's List", note: "3 semesters · Taylor's University" },
  { title: "Excellence Scholarship", note: "Taylor's University" },
  { title: "SHINE Gold Award", note: "Taylor's University" },
  { title: "Partial Scholarship", note: "Beijing Institute of Technology" },
  { title: "IBM Machine Learning", note: "Professional Certificate · Coursera" },
  { title: "Google AI Essentials", note: "Coursera" },
  { title: "Data Science Math Skills", note: "Duke University · Coursera" },
];
