/* Asset registry. Edit metadata freely; run `python scripts/generate_assets.py` to add new files.
   Keep it valid JSON inside the assignment (double quotes, no trailing commas). */
window.PORTFOLIO_ASSETS = {
  "projects": [
    {
      "id": "abenida",
      "title": "Abenida: High-Resolution Flood Susceptibility Mapping",
      "category": "Machine Learning",
      "description": "Spatial machine learning research project mapping flood susceptibility in Zamboanga City.",
      "problem": "Identifying which parts of Zamboanga City are most susceptible to flooding, at high resolution.",
      "technologies": [
        "Python",
        "React",
        "Vite",
        "Leaflet",
        "Supabase",
        "Vercel",
        "Docker"
      ],
      "features": [
        "Map interface with satellite basemaps, barangay boundaries, historical flood points and a model-validation dashboard",
        "Training pipeline (GWPCA, GWR/MGWR, MARS, SVM) on 44,000+ samples and 28 terrain, hydrological and rainfall features, with Sentinel-1 SAR flood extents as labels",
        "Six model variants benchmarked against an MGWR baseline using spatial-block cross-validation and leave-one-event-out testing across three flood events",
        "Containerized backend API and a retraining workflow for new flood data"
      ],
      "github": "",
      "demo": ""
    },
    {
      "id": "crimsotech",
      "title": "Crimsotech: Used Electronics Marketplace",
      "category": "Full-Stack",
      "description": "Multi-platform marketplace for buyers, sellers, riders and administrators, built by a 5-member team.",
      "problem": "A single marketplace ecosystem connecting buyers, sellers, riders and administrators for used electronics.",
      "technologies": [
        "Python",
        "Django",
        "Django REST Framework",
        "React",
        "TypeScript",
        "TailwindCSS",
        "TensorFlow",
        "Keras",
        "PostgreSQL",
        "Docker"
      ],
      "features": [
        "800+ API endpoints with Django REST Framework",
        "Admin dashboards and web interfaces in React and TypeScript",
        "WebSocket real-time tracking and notifications via Django Channels",
        "AI-powered product classification with TensorFlow and Keras",
        "PostgreSQL, Docker and deployment on DigitalOcean and Render"
      ],
      "github": "",
      "demo": ""
    },
    {
      "id": "jambangan-cms",
      "title": "Jambangan Cultural Dance Company CMS",
      "category": "Full-Stack",
      "description": "Content management system for organizational content and event management, built by a team of 3.",
      "problem": "Managing organizational content and events through one centralized digital system.",
      "technologies": [
        "PHP",
        "Laravel Livewire",
        "PostgreSQL",
        "Tailwind CSS",
        "Docker",
        "Render"
      ],
      "features": [
        "Responsive full-stack web application",
        "Centralized content and event management",
        "Docker-based deployment on Render"
      ],
      "github": "",
      "demo": ""
    }
  ],
  "samples": [],
  "certificates": [
    {
      "id": "kaggle-intro-ml",
      "title": "Intro to Machine Learning",
      "issuer": "Kaggle",
      "date": "December 3, 2026",
      "kind": "Course",
      "description": "Completed Kaggle's Intro to Machine Learning course.",
      "file": "assets/documents/certificates/kaggle-intro-to-machine-learning.png",
      "type": "png"
    },
    {
      "id": "ba-ds-sim",
      "title": "Data Science Job Simulation",
      "issuer": "British Airways (via Forage)",
      "date": "December 6, 2026",
      "kind": "Job Simulation",
      "description": "Modeled lounge eligibility at Heathrow Terminal 3 and predicted customer buying behaviour.",
      "file": "assets/documents/certificates/british-airways-data-science-job-simulation.png",
      "type": "pdf",
      "missing": true
    },
    {
      "id": "bcg-it-sim",
      "title": "IT Architecture Job Simulation",
      "issuer": "BCG Platinion (via Forage)",
      "date": "December 5, 2026",
      "kind": "Job Simulation",
      "description": "Assessed client pain points, designed future-ready solutions and built the project plan for SmartBank.",
      "file": "assets/documents/certificates/bcg-platinion-it-architecture-job-simulation.png",
      "type": "pdf",
      "missing": true
    },
    {
      "id": "gemini-student",
      "title": "Gemini Certified Student (University)",
      "issuer": "Google for Education",
      "date": "November 29, 2026",
      "kind": "Certification",
      "description": "Demonstrated the knowledge, skills and basic competencies needed to use Google AI. Valid through November 29, 2029.",
      "file": "assets/documents/certificates/gemini-certified-student-university.png",
      "type": "pdf",
      "missing": true
    },
    {
      "id": "assets-documents-certificates-bcg-platinion-it-architecture-job-simulation-png",
      "title": "Bcg Platinion It Architecture Job Simulation",
      "issuer": "",
      "date": "",
      "kind": "Certificate",
      "description": "",
      "file": "assets/documents/certificates/bcg-platinion-it-architecture-job-simulation.png",
      "type": "png"
    },
    {
      "id": "assets-documents-certificates-british-airways-data-science-job-simulation-png",
      "title": "British Airways Data Science Job Simulation",
      "issuer": "",
      "date": "",
      "kind": "Certificate",
      "description": "",
      "file": "assets/documents/certificates/british-airways-data-science-job-simulation.png",
      "type": "png"
    },
    {
      "id": "assets-documents-certificates-gemini-certified-student-university-png",
      "title": "Gemini Certified Student University",
      "issuer": "",
      "date": "",
      "kind": "Certificate",
      "description": "",
      "file": "assets/documents/certificates/gemini-certified-student-university.png",
      "type": "png"
    }
  ],
  "images": []
};
