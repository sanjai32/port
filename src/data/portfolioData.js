/**
 * All site content lives here. Everything describes work that exists;
 * unfinished parts of a project go in its `note`, not in `built`.
 */
import { joinedLabel, tenure } from './tenure'

export const profile = {
  name: 'Sanjai Kumar',
  initials: 'SK',
  label: 'Software Developer / Full-Stack / AI-ML',
  headline: 'Building software that solves real\u2011world problems.', // \u2011 = hyphen that never wraps
  intro:
    'I develop practical software solutions and explore intelligent technologies through full-stack engineering and machine learning.',
  facts: [
    { label: 'Current role', value: 'Junior Software Developer', detail: 'RediSolve Software Private Limited' },
    { label: 'Experience', value: tenure, detail: `Since ${joinedLabel}` },
    { label: 'Technical focus', value: 'Python, FastAPI, Django, React', detail: 'Applied AI and machine learning' },
    { label: 'Location', value: 'Chennai, India' },
  ],
}

export const links = {
  email: 'sanjaikumar964@gmail.com',
  github: 'https://github.com/sanjai32',
  linkedin: 'https://www.linkedin.com/in/sanjai-kumar-808126276/',
  resume: '/resume.pdf',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  lead: 'I work across the whole application: the database, the API, the interface and the deployment.',
  paragraphs: [
    'At RediSolve I build software that other teams rely on for their daily work, including an IT asset system, an assessment platform and a court case platform. Most of it runs on Python, with FastAPI or Django behind a React interface.',
    'I use machine learning where it does a specific job. In my projects that has meant face recognition to confirm who is collecting an asset, a self-hosted language model to validate assessment answers, and OCR to read documents. Alongside that work I am building a deeper understanding of how models are designed, trained and evaluated.',
    'I start from the workflow people follow today, then decide where each responsibility belongs. I keep access rules on the server, cover important behaviour with automated tests, and keep improving a system once people are using it.',
  ],
}

export const experience = [
  {
    role: 'Junior Software Developer',
    company: 'RediSolve Software Private Limited',
    period: `${joinedLabel} – Present`,
    meta: [tenure, 'Chennai, India'],
    summary: 'Full-stack development of applications used in day-to-day work, from API design to deployment.',
    points: [
      'Built the IT asset circulation system as its sole developer, from requirements and database design to deployment on Linux.',
      'Develop REST APIs in FastAPI and Django REST Framework, covering authentication, role-based access and background jobs.',
      'Build React interfaces for asset management, candidate assessments and court case dashboards.',
      'Integrated face verification into asset handovers, and a self-hosted DeepSeek model into answer validation.',
      'Automated case tracking across four Indian High Court portals with Selenium and OCR.',
      'Work with the teams using each system to gather requirements, fix problems and make improvements after launch.',
    ],
    stack: ['Python', 'FastAPI', 'Django', 'React', 'MongoDB', 'PostgreSQL', 'Selenium', 'Linux', 'Git'],
  },
  {
    role: 'Data Analytics & Science Intern',
    company: 'Imarticus Learning',
    period: '1-month internship',
    meta: [],
    points: [
      'Cleaned and prepared datasets from multiple sources for analysis.',
      'Built interactive Power BI dashboards and used Power Query for extraction and transformation.',
    ],
    stack: ['Power BI', 'Power Query'],
  },
]

export const journey = [
  { title: 'Full-stack development', text: 'Started with Django and React: APIs on one side, interfaces on the other, and the contract between them.' },
  { title: 'Assessment platform', text: 'Role-based journeys, two assessment modes and real HR users on a live platform.' },
  { title: 'AI integration', text: 'A self-hosted DeepSeek model for answer validation, and a monitoring model for proctoring.' },
  { title: 'Document engineering', text: 'A FastAPI and Flutter platform that routes document work across specialised engines.' },
  { title: 'Court automation', text: 'A multi-tenant platform that follows cases across four High Court portals.' },
  { title: 'Face-verified asset system', text: 'Built end to end on my own, with face-scan handovers, HR sync and anomaly detection.' },
  { title: 'Machine learning', text: 'Now working from applied integration towards the fundamentals underneath it.' },
]

export const process = [
  { title: 'Understand', text: 'Start with the problem and the workflow people follow today, before any feature list.' },
  { title: 'Design', text: 'Break it into backend, frontend, data and integrations, and decide where each responsibility lives.' },
  { title: 'Build', text: 'Choose the technology that fits the job, then implement it in small, testable parts.' },
  { title: 'Test', text: 'Check against real workflows and the edge cases that only appear with real data.' },
  { title: 'Improve', text: 'Tighten performance, reliability and usability once people are using the system.' },
]

export const education = [
  { title: 'B.E. Computer Science', place: 'S.A. Engineering College', detail: '2021 – 2025' },
  { title: 'Certifications', place: 'AWS Cloud', detail: 'Full Stack Development; Data Science and Analytics' },
]

/**
 * Card image: `shots`, a list of { label, src, alt } (real screenshots only), or, without any, the `flow` steps.
 * Optional: `repo` and `demo` URLs. Without a `repo`, the card says the source is private.
 */
export const projects = [
  {
    id: 'asset-circulation',
    title: 'IT Asset Circulation System',
    status: 'In daily use',
    summary:
      'A web application the IT team uses to issue, return and track laptops, security keys, headsets and access keys, with each handover confirmed by a face scan.',
    problem:
      'The IT team needed to know who holds which asset at any moment. With manual entries it was hard to prove who took an asset, follow up late returns or keep employee records in line with HR.',
    built: [
      'Face registration and verification with InsightFace, with face templates encrypted at rest.',
      'An admin-run issue and return workflow with single-use face scans, email receipts and a full audit trail.',
      'Employee sync from the HR database every 15 minutes, over a read-only connection.',
      'Isolation Forest anomaly detection that flags unusual loans for an administrator to review.',
      '225 automated tests, and a load test at about 97 requests per second with 20 concurrent administrators and no errors.',
    ],
    flow: [
      { step: 'Select asset', tech: 'React' },
      { step: 'Scan face', tech: 'InsightFace' },
      { step: 'Verify employee', tech: 'ONNX Runtime' },
      { step: 'Record handover', tech: 'MongoDB' },
      { step: 'Send receipt', tech: 'SMTP' },
    ],
    stack: ['FastAPI', 'React', 'MongoDB', 'InsightFace', 'ONNX Runtime', 'scikit-learn', 'SQL Server', 'pytest'],
    note: 'Maintenance risk uses a rule-based score today. A Random Forest model is in place and takes over once enough repair history has been recorded.',
  },
  {
    id: 'assessment',
    title: 'AI-Powered Assessment Platform',
    status: 'Live in production',
    summary:
      'A platform the HR team uses to create, run and review multiple-choice and technical candidate assessments.',
    problem:
      'HR needed one place to create assessments, run them with or without monitoring, and review the results, instead of joining separate tools together.',
    built: [
      'Django REST Framework APIs for creating assessments, delivering them and returning results.',
      'Separate role-based journeys for HR and candidates, with React interfaces for each.',
      'Answer validation by a DeepSeek 32B model on a self-managed server, so assessment content stays on private infrastructure.',
      'A proctored mode that uses a trained monitoring model during the session.',
    ],
    flow: [
      { step: 'HR creates assessment', tech: 'Django REST' },
      { step: 'Candidate completes it', tech: 'React' },
      { step: 'Session is monitored', tech: 'Optional' },
      { step: 'Answers are validated', tech: 'DeepSeek 32B' },
      { step: 'HR reviews results', tech: 'React' },
    ],
    stack: ['Django', 'Django REST Framework', 'React', 'DeepSeek 32B', 'REST APIs'],
    note: 'The models support validation and monitoring. They do not make hiring decisions.',
  },
  {
    id: 'court-cases',
    title: 'Court Case Automation Platform',
    status: 'Multi-tenant platform',
    summary:
      'A case management platform for legal chambers that tracks cases across the Calcutta, Madras, Karnataka and Bombay High Courts.',
    problem:
      'Chambers check each case by hand on several court websites, each with its own layout, search process and case number format, and repeat that for every case.',
    built: [
      'Separate workspaces for each organisation and a five-level role hierarchy, enforced on the server.',
      'A dedicated Selenium integration for each court, because every portal has its own structure.',
      'Image processing with PaddleOCR, EasyOCR and OpenCV inside the automated search.',
      'Scheduled re-checks of registered cases, and cause-list PDFs parsed into structured data.',
    ],
    flow: [
      { step: 'Register case once', tech: 'Django REST' },
      { step: 'Run scheduled check', tech: 'Background job' },
      { step: 'Search court portal', tech: 'Selenium' },
      { step: 'Read images and PDFs', tech: 'OCR, pdfplumber' },
      { step: 'Update dashboard', tech: 'React' },
    ],
    stack: ['Django', 'React', 'PostgreSQL', 'Selenium', 'PaddleOCR', 'OpenCV', 'pdfplumber', 'Nginx'],
  },
  {
    id: 'pdf-tools',
    title: 'PDF Processing Platform',
    status: 'Production platform',
    summary:
      'A web and mobile document platform with 31 tools for organising, editing, securing, optimising and converting PDF files.',
    problem:
      'Common document work such as merging, converting, compressing and OCR was spread across paid services. That meant recurring cost, and documents leaving the company’s control.',
    built: [
      'A FastAPI backend with the endpoints behind every tool.',
      'A processing layer that sends each operation to the engine best suited to it.',
      'A Flutter mobile application that uses the same API as the web client.',
      'Large-file support across upload, processing and download.',
    ],
    flow: [
      { step: 'Upload document', tech: 'Flutter, web' },
      { step: 'Analyse structure', tech: 'FastAPI' },
      { step: 'Route to engine', tech: 'Processing layer' },
      { step: 'Convert or optimise', tech: 'PDF, OCR' },
      { step: 'Export result', tech: 'FastAPI' },
    ],
    stack: ['FastAPI', 'Flutter', 'Dart', 'PyMuPDF', 'pikepdf', 'OCRmyPDF', 'OpenCV', 'WeasyPrint'],
  },
]

export const moreProjects = [
  {
    title: 'Learning Management System',
    text: 'A learning platform with courses, assignments and live meetings.',
    stack: 'FastAPI, React, SQLModel, WebRTC',
  },
  {
    title: 'DoS Detection for SDN-Based IoT Networks',
    text: 'A hybrid approach that uses KNN to classify traffic and LightGBM to detect anomalies, then alerts administrators.',
    stack: 'Python, KNN, LightGBM',
  },
  {
    title: 'Cricket Data Analytics',
    text: 'Power BI reports on delivery-level data covering runs, wickets and player performance, with row-level security.',
    stack: 'Power BI, DAX',
  },
  {
    title: 'Supply Chain Analysis',
    text: 'A Power BI dashboard covering inventory, order fulfilment, supplier performance and transport costs.',
    stack: 'Power BI, SQL, DAX, Excel',
  },
]

export const skills = [
  { group: 'Programming languages', items: ['Python', 'JavaScript', 'SQL', 'Dart'] },
  { group: 'Frontend', items: ['React', 'Vite', 'HTML', 'CSS', 'Tailwind CSS', 'Zustand', 'Flutter'] },
  { group: 'Backend', items: ['FastAPI', 'Django', 'Django REST Framework', 'REST APIs', 'Pydantic', 'pytest'] },
  { group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server'] },
  {
    group: 'AI and machine learning',
    items: ['scikit-learn', 'InsightFace', 'ONNX Runtime', 'OpenCV', 'NumPy', 'PaddleOCR', 'EasyOCR', 'Self-hosted LLMs'],
  },
  { group: 'Automation and documents', items: ['Selenium', 'pdfplumber', 'PyMuPDF', 'pypdf', 'OCRmyPDF'] },
  { group: 'Tools and platforms', items: ['Git', 'GitHub', 'Linux', 'Nginx', 'VS Code', 'Power BI'] },
]

export const learning = [
  { title: 'Machine learning', text: 'Model selection, training and evaluation, building on my scikit-learn work.' },
  { title: 'Deep learning with PyTorch', text: 'Neural networks, CNNs for image classification, and training and validation loops.' },
  { title: 'Computer vision', text: 'Going deeper into the methods behind the face recognition and OCR tools I already use.' },
  { title: 'LLM applications', text: 'Designing reliable systems around self-hosted language models.' },
]

export const contact = {
  heading: 'Let’s connect.',
  text: 'Interested in discussing software development opportunities, technical projects, or collaboration?',
}
