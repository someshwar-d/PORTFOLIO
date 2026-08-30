export const PROFILE = {
  name: "Someshwar D",
  role: "AI & Data Science Engineer",
  email: "someshdhina@gmail.com",
  github: "https://github.com/someshwar-d",
  linkedin: "https://www.linkedin.com/in/somesh-dhina-873b373aa/",
};

export const CAPABILITIES = [
  {
    id: "01",
    title: "DATA SCIENCE",
    tech: ["Python", "NumPy", "Pandas", "SQL", "Matplotlib", "Statistics"],
  },
  {
    id: "02",
    title: "MACHINE LEARNING",
    tech: ["Scikit-learn", "XGBoost", "Feature Engineering", "Model Evaluation"],
  },
  { id: "03", title: "DEEP LEARNING", tech: ["PyTorch", "TensorFlow"] },
  {
    id: "04",
    title: "NLP",
    tech: ["Transformers", "Hugging Face", "LangChain", "IndicTrans2"],
  },
  { id: "05", title: "COMPUTER VISION", tech: ["OpenCV", "OCR"] },
  { id: "06", title: "BACKEND SYSTEMS", tech: ["FastAPI", "Docker", "Git", "GitHub"] },
] as const;

export const PROJECTS = [
  {
    title: "Telco Customer Churn Prediction",
    kind: "DATA SCIENCE",
    problem: "Identify subscribers likely to leave a telecom service.",
    approach: "Exploratory analysis, cleaning and feature engineering on customer records.",
    model: "Classification models with scikit-learn, compared on standard evaluation metrics.",
    result: "A reproducible churn pipeline with interpretable feature importance.",
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    link: "https://github.com/someshwar-d/telco-customer-churn-prediction",
  },
  {
    title: "SupplyPulse — Supply Chain Intelligence",
    kind: "DATA SCIENCE",
    problem: "Give operations teams a single view into supply chain health and risk.",
    approach:
      "End-to-end analysis of supply chain data covering demand, inventory and delivery patterns.",
    model:
      "Forecasting and statistical models that flag inventory and delivery risk and score supplier performance.",
    result: "Data-driven insights that support better day-to-day operational decisions.",
    tech: ["Python", "Pandas", "Scikit-learn", "Forecasting", "Statistics", "Streamlit"],
  },
] as const;

export const TIMELINE = [
  {
    period: "PRESENT",
    title: "Co-Builder",
    org: "Tamil AI",
    body: "Building AI systems across language, documents and retrieval — FastAPI services, NLP pipelines, OCR and RAG with IndicTrans2.",
    tags: ["FastAPI", "NLP", "OCR", "RAG", "IndicTrans2"],
  },
  {
    period: "EDUCATION",
    title: "B.Tech",
    org: "Artificial Intelligence & Data Science",
    body: "Undergraduate study across statistics, machine learning, deep learning and systems engineering.",
    tags: ["Statistics", "Machine Learning", "Deep Learning"],
  },
] as const;

export const CERTIFICATIONS = [
  { title: "Python for Data Science", issuer: "IBM" },
  { title: "Probability for Data Science", issuer: "Course Certification" },
] as const;
