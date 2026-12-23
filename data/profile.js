// Single source of truth for everything on the site.
// Edit this file to update your portfolio — no component changes needed.

export const profile = {
  name: "Ayush Debnath",
  shortName: "Ayush",
  role: "B.Tech (Hons.) Mechanical Engineering + M.Tech Manufacturing Science & Engineering",
  institute: "IIT Kharagpur",
  // Short line after the role in the hero — where you are right now.
  headline: "Research intern at Stanford",
  tagline:
    "I work on making neural networks efficient, physically grounded and trustworthy — benchmarks for AI on engineering design, spiking networks for 3D perception, neural operators for PDEs, and multimodal models for clinical and field diagnosis.",
  email: "ayush.d@kgpian.iitkgp.ac.in",
  linkedin: "https://www.linkedin.com/in/ayush-debnath-142b73201/",
  github: "https://github.com/ayushdebnath012",
  // TODO: add if you want it shown; leave "" to hide the link
  scholar: "",
  // The PDF at public/Ayush_Debnath_Resume.pdf enables the résumé button
  resume: "/Ayush_Debnath_Resume.pdf",
  location: "Kharagpur, India",
};

// The site is a static export, so there's no server to receive form posts.
// Applications are relayed to your inbox by Web3Forms.
//
//   1. Go to https://web3forms.com, enter ayush.d@kgpian.iitkgp.ac.in
//   2. They email you an access key — paste it below
//
// No account or password needed, and the free tier is unlimited. Until the
// key is set, the Apply button falls back to opening a pre-addressed email,
// so the board keeps working either way.
export const formConfig = {
  accessKey: "",
  endpoint: "https://api.web3forms.com/submit",
};

export const researchInterests = [
  "Neural Operators & PINNs",
  "Spiking Neural Networks",
  "AI Evaluation & Benchmarks",
  "Vision–Language Models",
  "Federated Learning",
  "Efficient Inference",
  "Scientific Machine Learning",
];

export const about = [
  `I'm a dual-degree student at IIT Kharagpur working across the boundary between machine learning and the physical sciences. Most of my research asks a version of the same question: how do we get neural networks to do more with less — less latency, less data, less private information leaving the device, or less disregard for the physics of the problem?`,
  `Right now that means neural PDE solvers for elastic wave propagation at Stanford. Before that, at Carnegie Mellon, I co-authored CAD2Solve, a benchmark of how well AI models can model and simulate engineering designs, which was recommended for a poster at the AAAI 2027 EvalAIScientists workshop. At Purdue I worked on Active Spiking Perception, a 3D point-cloud recognition model that uses its own membrane potentials to decide where to look next and when to stop. My bachelor's thesis covered two projects: OmniMed-FL, a multimodal federated learning framework for clinical diagnosis accepted at IEEE GLOBECOM 2026, and a vision–language pipeline for diagnosing crop stress and disease.`,
];

export const education = [
  {
    program:
      "Dual Degree — B.Tech (Hons.) Mechanical Engineering + M.Tech Manufacturing Science & Engineering",
    institution: "Indian Institute of Technology Kharagpur",
    score: "CGPA 8.03 / 10",
    year: "2027",
  },
  {
    program: "All India Senior School Certificate Examination (Class XII)",
    institution: "South Point High School, Kolkata",
    score: "95.8%",
    year: "2021",
  },
  {
    program: "All India Secondary School Examination (Class X)",
    institution: "South Point High School, Kolkata",
    score: "97%",
    year: "2019",
  },
];

export const experience = [
  {
    title: "Research Intern",
    org: "Stanford University",
    advisor:
      "Mentored by Divakar Vashisth, who conducted his PhD research under Prof. Tapan Mukerji",
    dept: "",
    period: "Dec 2026 — Present",
    current: true,
    tags: ["PINNs", "Fourier Neural Operators", "Elastic Wave Propagation"],
    points: [
      "Developing Physics-Informed Neural Networks (PINNs) and Fourier Neural Operators (FNOs) to solve the equations governing elastic wave propagation.",
      "Compared the accuracy, stability and physical consistency of the learned solvers with those of finite-difference and finite-element methods.",
      "Combined PDE residuals with initial and boundary conditions in the training loss to enforce physical constraints.",
      "Tested FNOs as fast surrogate models for wave dynamics under varying initial and boundary conditions.",
    ],
  },
  {
    title: "Research Intern",
    org: "Carnegie Mellon University",
    advisor: "Mentored by Yash Savani, a PhD student advised by Prof. Zico Kolter",
    dept: "School of Computer Science",
    period: "Sep 2026 — Dec 2026",
    current: false,
    tags: ["Benchmarks", "CAD", "Finite Element Analysis", "AI Evaluation"],
    points: [
      "Co-authored a benchmark to test whether AI models can build CAD geometry and run finite element simulations.",
      "Evaluated 14 AI models on 100 engineering tasks. The best model matched reference values within tolerance on 21 of 32 tasks.",
      "Examined solver logs and found six faulty simulations that passed both numerical and file checks in controlled tests.",
    ],
  },
  {
    title: "Research Intern",
    org: "Purdue University",
    advisor: "Prof. Sayeed Shafayet Chowdhury",
    dept: "Department of Computer Science",
    period: "Nov 2025 — Aug 2026",
    current: false,
    tags: ["Spiking Neural Networks", "3D Point Clouds", "Anytime Inference", "PyTorch"],
    points: [
      "Developed the Active Spiking Perception (ASP) model for energy-efficient 3D point cloud recognition.",
      "Designed a policy that uses neurons' membrane potentials to select the next region of a point cloud and stops inference when the model reaches a confidence threshold.",
      "Achieved 90.62% classification accuracy on ModelNet40 and 93.28% on ModelNet10.",
    ],
  },
  {
    title: "Bachelor's Thesis Project 1: OmniMed-FL",
    org: "IIT Kharagpur",
    advisor: "Prof. Sudip Misra",
    dept: "Department of Computer Science and Engineering",
    period: "Apr 2025 — Jun 2026",
    current: false,
    tags: ["Federated Learning", "Multimodal", "Explainability", "Clinical AI"],
    points: [
      "Developed a federated learning model that combined medical images and clinical notes for diagnosis while keeping patient data at each participating site.",
      "Achieved a macro-F1 score of 0.956 on non-IID data, retaining 99.1% of the centralized model's performance.",
      "Added prediction explanations and evidence retrieval to help clinicians review the model's diagnoses.",
    ],
  },
  {
    title: "Bachelor's Thesis Project 2: Crop Stress and Disease Diagnosis",
    org: "IIT Kharagpur",
    advisor: "Prof. Sudip Misra",
    dept: "Department of Computer Science and Engineering",
    period: "Apr 2025 — Jun 2026",
    current: false,
    tags: ["VLM", "LLM", "Flutter", "Firebase"],
    points: [
      "Used a vision-language model to identify leaf discoloration, lesions and texture changes in crop images.",
      "Combined these observations with sensor readings and agronomic data in a large language model to explain likely causes of crop stress and recommend actions.",
      "Built a Flutter app with a Firebase backend for image capture, real-time diagnosis and feedback.",
    ],
  },
  {
    title: "Computer Vision Intern",
    org: "Indian Institute of Science, Bangalore",
    advisor: "Prof. S. N. Omkar",
    dept: "Aerospace Engineering Department",
    period: "Dec 2024 — Apr 2025",
    current: false,
    tags: ["Optical Flow", "YOLOv11", "ResNet50", "GANs"],
    points: [
      "Implemented optical flow (Lucas–Kanade), YOLOv11, and MediaPipe for motion tracking and analysis.",
      "Designed and implemented a novel motion-capture (MoCap) model from scratch using PyTorch, ResNet50 and CNNs.",
      "Analyzed a dataset of over 20,000 images to extract keypoints in 3D human poses with six degrees of freedom.",
      "Used generative models (GANs) to synthesize training images, reaching 0.80 accuracy on the augmented set.",
    ],
  },
  {
    title: "Full Stack Web Development Intern",
    org: "IIT Roorkee",
    advisor: "Prof. Sudip Roy",
    dept: "Computer Science and Engineering Department",
    period: "May 2024 — Jul 2024",
    current: false,
    tags: ["React", "Node.js", "MongoDB", "AWS", "Docker"],
    points: [
      "Created a dynamic website using HTML, CSS, JavaScript, React.js and Material-UI.",
      "Implemented backend functionality with Node.js, Express.js and MongoDB for data management.",
      "Added role-based login and a file storage system; deployed using AWS and Docker.",
    ],
  },
  {
    title: "Machine Learning Intern",
    org: "IIT Delhi",
    advisor: "Prof. Shaurya Shriyam",
    dept: "Mechanical Engineering Department",
    period: "Jan 2024 — Apr 2024",
    current: false,
    tags: ["ANN", "Trajectory Prediction", "LSTM"],
    points: [
      "Developed an ANN-based model using displacement and direction changes for pedestrian trajectory prediction.",
      "Improved trajectory accuracy through parameter tuning on 14,861 unidirectional and 9,673 bidirectional samples.",
      "Analyzed Social-LSTM, Social GAN and SR-LSTM, integrating insights to enhance spatiotemporal accuracy.",
    ],
  },
];

export const projects = [
  {
    title: "CAD2Solve — A Benchmark for Modeling and Simulating Engineering Designs",
    blurb:
      "AAAI 2027 workshop paper (EvalAIScientists), recommended for a poster. 100 engineering tasks that test whether AI models can build a design in CAD and analyze it with finite elements.",
    tags: ["Benchmarks", "CAD", "Finite Element Analysis", "AI Evaluation"],
    link: { label: "Read the full write-up", href: "/publications#cad2solve" },
    points: [
      "Evaluated 14 AI models on 100 engineering tasks covering CAD construction and finite element analysis.",
      "The best model matched reference values within tolerance on 21 of 32 tasks.",
      "Used solver logs to identify six faulty simulations that passed both numerical and file checks in controlled tests.",
    ],
  },
  {
    title: "OmniMed-FL — Multimodal Federated Learning for Clinical Diagnosis",
    blurb:
      "Accepted at IEEE GLOBECOM 2026 (SAC E-Health). A federated framework that fuses medical imaging with clinical text while patient data stays decentralized.",
    tags: ["Federated Learning", "Multimodal", "Explainability", "Clinical AI"],
    link: { label: "Read the full write-up", href: "/publications#omnimed-fl" },
    points: [
      "Combines medical imaging and clinical text in a federated setup, so training never requires pooling patient data across sites.",
      "Achieves 0.956 Macro-F1 under non-IID settings — 99.1% of the centralized model's performance.",
      "Includes explainability and evidence retrieval so predictions can support, rather than replace, clinical decision-making.",
    ],
  },
  {
    title: "AI-Powered HR Chatbot — Open IIT OpenSoft 2025",
    blurb:
      "Silver medal. An HR assistant that monitors employee well-being from conversations, flags at-risk employees, and explains why.",
    tags: ["GPT-4", "DistilBERT", "SHAP", "Next.js", "FastAPI", "PostgreSQL"],
    points: [
      "Won Silver in Open IIT OpenSoft 2025 with a chatbot for employee engagement, well-being monitoring and personalised conversations.",
      "Integrated GPT-4 for dialogue, DistilBERT sentiment analysis and SHAP-based explainability to identify at-risk employees and generate context-aware HR interactions.",
      "Built the full stack on Next.js, FastAPI and PostgreSQL, with HR analytics dashboards, employee reports and automated workflows.",
    ],
  },
  {
    title: "Product Embeddings for Search Optimization",
    blurb:
      "Scraped and embedded 14k Amazon products across 5 categories, then benchmarked embedding models with a contrastive scoring metric.",
    tags: ["BERT", "t-SNE", "BeautifulSoup4", "TensorFlow"],
    points: [
      "Scraped 14k products across 5 categories from Amazon using BeautifulSoup4.",
      "Plotted quantitative distributions in box plots after removing IQR outliers.",
      "Used the TensorFlow Embedding Projector for 3D PCA and t-SNE visualizations of the word embeddings.",
      "Developed a contrastive metric on which BERT outperformed Skip-Gram and GloVe by 10–15%.",
    ],
  },
  {
    title: "Airline Delay Prediction",
    blurb:
      "Delay forecasting over 3M flight records, paired with a genetic algorithm that reschedules flights to minimize propagated delay.",
    tags: ["XGBoost", "CNN-LSTM", "Genetic Algorithms", "AWS EC2"],
    points: [
      "Used XGBoost, ANN, LSTM and CNN-LSTM for delay prediction with temporal and categorical features.",
      "Applied Pearson correlation, Kruskal–Wallis H-test, z-score, label encoding and IQR pruning on 3M records.",
      "Implemented a genetic algorithm for flight rescheduling using selection, crossover and mutation.",
      "Pulled data via API on AWS EC2 and added real-time weather with OpenCage; engineered season, traffic and time-of-day features.",
    ],
  },
  {
    title: "Mentorella — Mobile Application",
    blurb:
      "A Flutter app connecting JEE aspirants with mentors in real time, built on Firebase.",
    tags: ["Flutter", "Firebase", "Cloud Functions", "REST"],
    points: [
      "Contributed to Mentorella, a Flutter app enabling real-time mentor–mentee connections for JEE aspirants.",
      "Integrated Firebase Authentication, Cloud Firestore and FCM for login, NoSQL storage and push notifications.",
      "Developed session notification logic using Firestore queries, Cloud Functions and a custom REST API.",
      "Used Provider and GoRouter, and optimized Firestore streams for better performance and lower backend usage.",
    ],
  },
  {
    title: "Movie Platform",
    blurb:
      "A MERN movie discovery platform with vector and fuzzy search across title, plot and cast.",
    tags: ["MERN", "MongoDB Atlas", "Vector Search", "Tailwind"],
    points: [
      "Built a scalable, responsive UI using React and Tailwind CSS.",
      "Created the platform on the MERN stack with advanced language and genre filters.",
      "Implemented vision search using OpenAI's model and MongoDB Atlas vector search.",
      "Designed search by title, plot and cast using MongoDB fuzzy search, increasing search accuracy.",
    ],
  },
];

// Awards only — papers and conference presentations live in `publications`
// and `presentations` below and get their own page.
export const highlights = [
  {
    label: "Silver — Open IIT OpenSoft 2025",
    detail:
      "AI-powered HR chatbot for employee well-being monitoring, built with GPT-4, DistilBERT, SHAP, Next.js, FastAPI and PostgreSQL.",
  },
  {
    label: "JEE Advanced 2022 — AIR 4708",
    detail: "Among 250,000+ Mains-qualified candidates.",
  },
  {
    label: "JEE Main 2022 — 99.1 percentile",
    detail: "Top 1% among over 1,000,000 candidates nationally.",
  },
  {
    label: "WBJEE 2022 — Rank 318",
    detail: "Among 100,000 candidates in the state joint examination.",
  },
  {
    label: "Atmadeep Young Scholars Award 2018",
    detail: "Awarded by The Times of India; ranked among the top 20 students in the state.",
  },
];

// Papers. Each entry becomes a full card on /publications; `id` is the anchor
// (so /publications#omnimed-fl deep-links to it). Any link left "" is hidden.
export const publications = [
  {
    id: "cad2solve",
    title:
      "CAD2Solve: A Benchmark for Modeling and Simulating Engineering Designs",
    // TODO: paste the author list exactly as it appears on the paper
    authors: "",
    venue: "AAAI 2027",
    venueLong: "AAAI Conference on Artificial Intelligence",
    track: "EvalAIScientists Workshop",
    date: "Dec 2026",
    // Change to "Accepted — Poster" once the decision is final.
    status: "Recommended for poster",
    tags: [
      "Benchmarks",
      "CAD",
      "Finite Element Analysis",
      "AI Evaluation",
      "Engineering Design",
    ],
    summary: [
      `Engineering design runs on a loop: build the geometry in CAD, then simulate it, usually with finite element analysis, to see how it behaves. AI models are increasingly asked to take part in that loop, and a benchmark for them has to check both halves. It has to ask whether the model built the right part, and whether the simulation it set up actually means anything.`,
      `CAD2Solve is a benchmark of 100 engineering tasks covering CAD construction and finite element analysis. We evaluated 14 AI models on it. The best model matched the reference values within tolerance on 21 of 32 tasks.`,
      `Checking only the outputs isn't enough. In controlled tests, six faulty simulations passed both the numerical check and the file check, and the solver logs were what identified them. A number in the right range and a well-formed output file don't mean the simulation is correct.`,
    ],
    stats: [
      { value: "100", label: "engineering tasks across CAD and FEA" },
      { value: "14", label: "AI models evaluated" },
      { value: "21 / 32", label: "tasks within tolerance for the best model" },
      { value: "6", label: "faulty simulations caught through solver logs" },
    ],
    contributions: [
      "A benchmark of 100 engineering tasks that covers both CAD construction and finite element analysis.",
      "An evaluation of 14 AI models against reference values, scored within tolerance.",
      "Solver-log checks that catch faulty simulations missed by numerical and file checks.",
    ],
    results: [
      "The best model matched reference values within tolerance on 21 of 32 tasks.",
      "Six faulty simulations passed both numerical and file checks in controlled tests and were identified from the solver logs.",
      "The area chair recommended the paper for a poster presentation.",
    ],
    // Paste URLs as they become available; each button appears only when set.
    links: { paper: "", code: "", slides: "", poster: "" },
  },
  {
    id: "omnimed-fl",
    title:
      "OmniMed-FL: A Robust Multimodal Federated Learning Framework for Clinical Diagnosis",
    // TODO: paste the author list exactly as it appears on the paper
    authors: "",
    venue: "IEEE GLOBECOM 2026",
    venueLong: "IEEE Global Communications Conference",
    track: "Selected Areas in Communications — E-Health",
    date: "Dec 2026",
    status: "Accepted",
    tags: [
      "Federated Learning",
      "Multimodal Learning",
      "Medical Imaging",
      "Clinical NLP",
      "Explainability",
    ],
    summary: [
      `Clinical diagnosis rarely rests on one kind of evidence. A radiologist reads the scan alongside the referral note, the history and the labs, and a model that wants to do the same needs both imaging and text. Those records are also the most tightly guarded data a hospital holds, so pooling them across institutions to train one large model is usually off the table.`,
      `Federated learning offers a way around this: hospitals train a shared model collaboratively and only model updates ever leave a site, never a patient record. But most federated work in healthcare is single-modality, and real deployments are far from the tidy setting most methods assume — every site has a different patient mix, different scanners and different documentation habits, so the data across clients is strongly non-IID.`,
      `OmniMed-FL is a multimodal federated learning framework that combines medical imaging with clinical text for diagnosis while keeping every site's patient data decentralized, and that is built to be robust to exactly that heterogeneity. Under non-IID client splits it reaches a Macro-F1 of 0.956 — 99.1% of what a centralized model trained on the pooled data achieves — so the privacy constraint costs almost nothing in accuracy.`,
      `A diagnostic model is only useful if a clinician can check it. The framework therefore pairs each prediction with an explanation and retrieves the supporting evidence, so its output reads as a case for a diagnosis rather than a verdict — the form that clinical decision support actually needs.`,
    ],
    stats: [
      { value: "0.956", label: "Macro-F1 under non-IID client splits" },
      { value: "99.1%", label: "of centralized-model performance retained" },
      { value: "2", label: "modalities fused: imaging + clinical text" },
    ],
    contributions: [
      "A federated training framework that fuses medical imaging and clinical text for diagnosis without centralizing any patient data.",
      "Robustness to non-IID data across participating sites — the realistic case where each hospital's population, equipment and documentation differ.",
      "Explainability and evidence retrieval built into the pipeline, so predictions come with a rationale a clinician can inspect.",
    ],
    results: [
      "0.956 Macro-F1 under non-IID settings.",
      "99.1% of the performance of a centralized model trained on pooled data — a near-zero privacy penalty.",
      "Evaluated on combined imaging and clinical-text inputs, not a single modality.",
    ],
    // Paste URLs as they become available; each button appears only when set.
    links: { paper: "", code: "", slides: "", poster: "" },
  },
  {
    id: "active-spiking-perception",
    title:
      "Active Spiking Perception: The Membrane Potential as a Belief State for Anytime 3D Point Cloud Recognition",
    authors:
      "Akarsh Jain, Arya Pawa, Ayush Debnath, Smera Rawal and Sayeed Shafayet Chowdhury",
    venue: "arXiv:2608.19232",
    venueLong: "arXiv",
    track: "",
    date: "Aug 2026",
    status: "Preprint",
    tags: [
      "Spiking Neural Networks",
      "3D Point Clouds",
      "Anytime Inference",
      "Energy-Efficient AI",
    ],
    summary: [
      `Spiking networks for point clouds usually scan space in a fixed order that ignores the input. Active Spiking Perception (ASP) lets the network choose instead. It reads the membrane potential of its own leaky integrate-and-fire neurons as a running belief over the classes, uses that belief to select the next chunk of the point cloud, and exits early once its confidence margin is high enough.`,
      `The selection policy is lightweight, adding about 2% to the backbone's parameters, and trains end to end. ASP reaches 90.62% on ModelNet40 and 93.28% on ModelNet10. That is 1.7 points below the strongest spiking baseline, which uses a larger backbone, but ASP adds an anytime interface with a certified exit rule.`,
      `The same mechanism carries over to dense prediction on ShapeNetPart and S3DIS, and to a non-spiking transformer, so the policy isn't tied to spiking backbones.`,
    ],
    stats: [
      { value: "90.62%", label: "accuracy on ModelNet40" },
      { value: "93.28%", label: "accuracy on ModelNet10" },
      { value: "~2%", label: "extra backbone parameters for the policy" },
    ],
    contributions: [
      "A policy that uses the membrane potential to select which region of the point cloud to observe next.",
      "A confidence-based early exit, with a proof that the exit rule attains distribution-free selective risk.",
      "A proof that leaky integration is the recursive log-posterior update of a Bayesian filter.",
    ],
    results: [
      "90.62% on ModelNet40 and 93.28% on ModelNet10.",
      "83.21 instance mIoU on ShapeNetPart.",
      "48.50 mIoU on S3DIS Area 5.",
    ],
    links: {
      paper: "https://arxiv.org/abs/2608.19232",
      code: "",
      slides: "",
      poster: "",
    },
  },
];

// Posters and talks. Shorter cards, same page.
export const presentations = [
  {
    id: "casml-2024",
    title: "Physics-Informed Neural Networks — research poster",
    type: "Poster",
    venue: "CASML 2024",
    venueLong:
      "International Conference on Applied AI and Scientific Machine Learning",
    location: "IISc Bangalore",
    date: "Dec 2024",
    tags: ["PINNs", "Scientific Machine Learning"],
    points: [
      "Presented a research poster on Physics-Informed Neural Networks — embedding governing physical equations into the training of neural networks for scientific and engineering problems.",
      "Attended the pre-conference workshop on Applied AI and Scientific Machine Learning, covering recent physics-informed and data-driven methods.",
      "The groundwork for the later neural-PDE-solver work on elastic wave propagation at Stanford.",
    ],
    links: { poster: "" },
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "C++", "C", "SQL", "JavaScript", "Dart", "HTML", "CSS"],
  },
  {
    group: "ML & Data",
    items: ["PyTorch", "NumPy", "Pandas", "Matplotlib", "Transformers", "TensorFlow"],
  },
  {
    group: "Web & Backend",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "FastAPI",
      "Flutter",
      "Firebase",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    group: "Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "AWS",
      "Google Colab",
      "Jupyter",
      "MATLAB",
      "COMSOL",
      "SolidWorks",
    ],
  },
];

export const coursework = [
  {
    group: "Computer Science",
    items: [
      "Programming and Data Structures",
      "Algorithms",
      "Computer Organization & Architecture",
      "Computer Networks",
      "OOP",
      "DBMS",
      "Operating Systems",
    ],
  },
  {
    group: "Machine Learning",
    items: [
      "AI Foundations and Applications",
      "Linear Algebra",
      "Soft Computing",
    ],
  },
  {
    group: "Mathematics",
    items: [
      "Advanced Calculus",
      "Partial Differential Equations",
      "Transform Calculus",
      "Automata Theory",
    ],
  },
  {
    group: "MOOCs",
    items: [
      "Neural Networks and Deep Learning",
      "Computer Vision",
      "Physics-Informed Neural Networks",
      "Structuring ML Projects",
      "Building LLMs",
    ],
  },
];

export const responsibility = [
  {
    title: "Secretary, Sports and Games",
    org: "Hall of Residence, IIT Kharagpur",
    period: "Nov 2023 — Jun 2024",
    points: [
      "Worked with the hall council to organize and manage sports events within the hostel.",
      "Managed a ₹10,000 training budget, expanding the range of sports activities in the hall.",
    ],
  },
];
