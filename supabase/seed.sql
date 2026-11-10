-- Seed Profile
INSERT INTO profiles (
  id, name, title, headline, subheadline, bio_paragraphs, 
  availability_status, location, email, phone, whatsapp_number, 
  github_url, linkedin_url, twitter_url, resume_url, resume_updated_at, stats
) VALUES (
  'main-profile',
  'Anubhav Singh',
  'AI/ML Engineer | GenAI Developer | Full Stack Developer',
  'Building Intelligent Systems. Turning Ideas Into Reality.',
  'I build intelligent applications, AI-powered systems, and scalable software solutions that solve real-world problems.',
  '["I am an AI/ML Engineer, GenAI Developer, and aspiring entrepreneur passionate about building systems that bridge the gap between cutting-edge artificial intelligence research and production-grade software engineering.", "My work centers on Agentic AI workflows, Multimodal Retrieval-Augmented Generation (RAG), scalable machine learning pipelines, and robust backend architectures. With a solid foundation in computer science and data science from KIET Group of Institutions and IIT Madras, I approach technical challenges with both mathematical rigor and product-oriented engineering.", "Beyond engineering, I am deeply interested in transforming complex technical capabilities into intuitive digital products that solve real-world problems for users and businesses."]'::jsonb,
  'Open to Internships | Collaborations | Freelance Projects',
  'India',
  'anubhavsingh.dev@gmail.com',
  '+91 98765 43210',
  '+919876543210',
  'https://github.com/Anubhavspeaks01',
  'https://linkedin.com/in/anubhavsingh-dev',
  'https://x.com/anubhavspeaks',
  '/resume.pdf',
  'November 2024',
  '{"projects_completed": 14, "technologies_explored": 28, "certifications_count": 8, "years_experience": "2+ Years"}'::jsonb
) ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  title = EXCLUDED.title,
  headline = EXCLUDED.headline,
  subheadline = EXCLUDED.subheadline,
  bio_paragraphs = EXCLUDED.bio_paragraphs,
  availability_status = EXCLUDED.availability_status;

-- Seed Projects
INSERT INTO projects (id, title, slug, short_description, problem_statement, solution, key_features, tech_stack, category, github_url, live_url, image_url, is_featured, is_published, sort_order)
VALUES 
(
  'proj-1',
  'Adaptive Agentic Multimodal RAG',
  'adaptive-agentic-multimodal-rag',
  'Intelligent multimodal retrieval-augmented generation system with agentic verification loops for complex document reasoning.',
  'Traditional RAG pipelines fail when processing complex multi-page documents containing dense tables, technical schematics, and charts, leading to high hallucination rates and lack of visual grounding.',
  'Designed an agentic RAG architecture incorporating LangGraph-driven routing, multimodal embeddings (SigLIP & BGE-M3), visual LLMs (Qwen3-VL), and automated self-reflection loops that verify citation grounding before generating the final response.',
  '["Multimodal vector indexing of tabular data, diagrams, and text with SigLIP & BGE-M3 embeddings", "Agentic query reformulation, document routing, and hallucination evaluation loops via LangGraph", "High-performance dense retrieval with FAISS vector database", "Visual reasoning over complex charts and multi-column figures with Qwen3-VL", "Structured citations and answer confidence scoring for high reliability"]'::jsonb,
  '["Python", "LangGraph", "LangChain", "Qwen3-VL", "BGE-M3", "SigLIP", "FAISS"]'::jsonb,
  'GenAI & RAG',
  'https://github.com/Anubhavspeaks01/Adaptive-Agentic-Multimodal-RAG',
  'https://github.com/Anubhavspeaks01/Adaptive-Agentic-Multimodal-RAG',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  true,
  true,
  1
),
(
  'proj-2',
  'Uber Demand Prediction System',
  'uber-demand-prediction-system',
  'End-to-end MLOps machine learning system predicting urban ride demand with automated pipelines and automated retraining.',
  'Urban mobility fleets face significant inefficiency due to dynamic supply-demand spatial mismatches, requiring accurate real-time forecasting across geographic micro-zones.',
  'Engineered an automated end-to-end MLOps pipeline featuring time-series lag feature extraction, hyperparameter tuning via Optuna, experiment tracking with MLflow, dataset versioning with DVC, and containerized deployment on AWS with automated CI/CD.',
  '["Automated spatio-temporal feature engineering and lag transformations", "Continuous experiment tracking and model registry using MLflow", "Data version control and reproducible dataset snapshots using DVC", "Automated hyperparameter optimization using Optuna Bayesian search", "Dockerized microservice architecture deployed via GitHub Actions on AWS"]'::jsonb,
  '["Python", "Scikit-learn", "MLflow", "DVC", "Docker", "AWS", "Optuna", "GitHub Actions"]'::jsonb,
  'MLOps & Cloud',
  'https://github.com/Anubhavspeaks01/Uber_Demand_Prediction',
  'https://github.com/Anubhavspeaks01/Uber_Demand_Prediction',
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
  true,
  true,
  2
),
(
  'proj-3',
  'MirrorFit',
  'mirrorfit',
  'Smart computer-vision powered fitness assistant delivering real-time exercise form correction and biomechanical tracking.',
  'Gym enthusiasts and home workout practitioners frequently incur joint injuries and suboptimal training progress due to poor posture and lack of immediate corrective feedback.',
  'Developed a computer vision system that tracks 33 human pose keypoints in real time, computes joint angle variations against biomechanical standards, and provides instant audio-visual guidance.',
  '["Real-time 30+ FPS pose estimation using MediaPipe and PyTorch", "Automated repetition counting and velocity tracking for strength training", "Real-time postural deviation warnings and angle calculation", "Interactive dashboard displaying workout analytics and form consistency"]'::jsonb,
  '["Python", "OpenCV", "MediaPipe", "PyTorch", "FastAPI", "React"]'::jsonb,
  'AI & Machine Learning',
  'https://github.com/Anubhavspeaks01/MirrorFit',
  'https://github.com/Anubhavspeaks01',
  'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
  true,
  true,
  3
) ON CONFLICT (id) DO NOTHING;

