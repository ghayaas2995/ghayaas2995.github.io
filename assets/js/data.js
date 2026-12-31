/*
  Portfolio content. Edit this file to change any text on the site.
  - Every project lives in PROJECTS. Its "id" becomes the URL: project.html?id=<id>
  - "domains" decides which domain pages list the project (keys from DOMAINS). List several to show it
    under each; the first one sets its colour and breadcrumb.
  - "images": add { src, caption } entries. Put files in assets/img/projects/.
  - "slots": image placeholders that only show in edit mode (add ?edit=1 to any URL).
  - "flow": a Mermaid diagram (https://mermaid.js.org). Keep labels short.
  - "hideSource": true leaves out the Source card.
*/

window.PROFILE = {
  name: "Mohamed Ghayaas Anjum",
  shortName: "Ghayaas",
  credential: "E.I.T. (APEGA)",
  title: "Data Scientist | AI Engineer",
  tagline: "Building Intelligent, Data-Driven Solutions",
  location: "Calgary, Alberta",
  status: "Canadian permanent resident. Open to Calgary onsite or remote across Canada.",
  email: "ghayaas2995@gmail.com",
  github: "https://github.com/ghayaas2995",
  linkedin: "https://www.linkedin.com/in/mohamedghayaas",
  resumePdf: "", // PLACEHOLDER: add assets/Mohamed_Ghayaas_Anjum_Resume.pdf and put that path here
  headshot: "assets/img/profile/animated.jpg",
  introVideo: "", // PLACEHOLDER: YouTube embed URL for the avatar intro, e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID
  lede: "Six years turning messy real-world data into machine learning and AI systems that hold up in front of regulators, clients and leadership. I work end to end with text, audio and image data, across different domains, taking each project from concept to production services, evaluating every result before anyone relies on it.",
  years: "6"
};

window.DOMAINS = {
  genai: { name: "Generative and Agentic AI", short: "Generative and Agentic AI", color: "#7635DC",
    blurb: "LLM, agent and vision systems: a Gemini audio classification service, RAG over regulatory filings, WHO guidelines and PubMed research, a LangGraph agent with Text-to-SQL, and imagery-based residence detection. Each is built so a person can check every result." },
  dataeng: { name: "Data engineering and cloud migration", short: "Data Engineering", color: "#B76E00",
    blurb: "Re-runnable pipelines that turn messy archives and government datasets into canonical, queryable stores, and a resumable cross-tenant SharePoint migration." },
  databricks: { name: "Azure Databricks and BI", short: "Databricks and BI", color: "#006C9C",
    blurb: "A leadership KPI platform: Databricks ETL from MongoDB, a custom OAuth2 connector for Xero, and one Power BI model across two legal entities." },
  stats: { name: "Statistical analysis and process automation", short: "Stats and Automation", color: "#118D57",
    blurb: "Regression, hypothesis testing and signal processing on sensor data, and the automation that turned analyst days into minutes." },
  personal: { name: "Personal projects", short: "Personal", color: "#C4285F",
    blurb: "Built on my own time: a crypto market data platform used to test trading strategies, with each verdict backed by evidence." },
  healthcare: { name: "Healthcare", short: "Healthcare", color: "#B71D18",
    blurb: "Clinical question answering with RAG, medical imaging, outcome analysis and public health prediction, with careful handling of small, messy and imbalanced data." },
  other: { name: "Other machine learning", short: "Other ML", color: "#0351AB",
    blurb: "Machine learning and statistics projects across forecasting, finance, sport, people analytics and recommender systems, each with its code on GitHub." }
};

/* Featured work on the home page, one slide each, in display order. "id" points to an entry in PROJECTS,
   which supplies the title, cover and link. The section turns to the next one every 5 seconds (TURN_EVERY in site.js). */
window.FEATURED = [
  {
    id: "noise-event-classifier",
    text: "Audio classification for noise compliance surveys at oil and gas facilities. I benchmarked YAMNet transfer learning and a CNN on log-Mel spectrograms, shipped a bagged ensemble of 10 TensorFlow/Keras CNNs, then moved to a multimodal LLM service on Gemini 2.5 Flash with schema-constrained output and analyst review.",
    skills: ["TensorFlow / Keras", "CNN ensemble", "Transfer learning (YAMNet)", "Log-Mel spectrograms", "Gemini 2.5 Flash", "Multimodal LLM", "Pydantic", "FastAPI", "Next.js", "Azure Blob Storage"]
  },
  {
    id: "medrag-clinical-guidelines",
    text: "Retrieval-augmented generation over WHO clinical guidelines and PubMed research articles. LlamaParse extracts the PDFs, BGE embeddings are indexed in Qdrant, and GPT-4o mini answers from the top 8 retrieved chunks with citations attached in code. DeepEval scores groundedness and relevance, and GitHub Actions with CloudFormation handles AWS releases.",
    skills: ["RAG", "LlamaIndex", "LlamaParse", "Qdrant", "BGE embeddings", "GPT-4o mini", "DeepEval", "FastAPI", "Docker", "AWS CloudFormation", "GitHub Actions (OIDC)"]
  },
  {
    id: "cold-chain-logistics-assistant",
    text: "An agentic AI assistant for refrigerated freight. A LangGraph ReAct agent chains three tools: Text-to-SQL over SQL Server fleet telemetry, RAG over standard operating procedures in Pinecone, and a live weather API. Secured with a semantic view, least-privilege database access and a full audit log, and deployed on AWS EC2.",
    skills: ["LangGraph", "ReAct agent", "Tool calling", "Text-to-SQL", "RAG", "Pinecone", "BGE-M3 embeddings", "SQL Server", "Docker", "AWS EC2", "GitHub Actions"]
  }
];

/* One short overview per role; achievements belong on the project pages. */
window.EXPERIENCE = [
  {
    role: "Data Scientist", org: "OpenCycle Technologies Inc.", place: "Calgary, AB", period: "Oct 2022 – Jul 2026",
    overview: "Data science and AI for Alberta's energy and oil & gas sector, taking solutions from problem definition to deployment. Served as analytical lead on a portfolio of 100+ noise monitoring and reporting projects for the province's municipal clients. The role covered machine learning on audio and sensor data, generative AI applications, data engineering on Azure and Databricks, and Power BI reporting for leadership."
  },
  {
    role: "Data Science Consultant", org: "Rubixe", place: "Bangalore, India", period: "Aug 2020 – Aug 2021",
    overview: "Client-facing machine learning projects in IT service management and banking. The role covered sourcing data from MySQL, exploratory analysis, classification and time series forecasting in Python, and model comparison and selection."
  },
  {
    role: "Data Analyst", org: "Microline Electronics", place: "Bangalore, India", period: "Jan 2019 – Mar 2020",
    overview: "Data management for a provincial property survey program. The role covered the MySQL property database behind the GIS surveys, and Python scripting to prepare coordinate data with onsite surveyors and the ArcGIS mapping team."
  }
];

window.EDUCATION = [
  { what: "Post-Degree Diploma in Data Analytics", note: "Distinction, Dean's Honour Roll", where: "Langara College", place: "Vancouver, BC", when: "2022", wes: false, logo: "assets/img/logos/langara.svg" },
  { what: "Master of Engineering (M.Tech), Structural Engineering", note: "Distinction", where: "Visvesvaraya Technological University", place: "Karnataka, India", when: "2018", wes: true, logo: "assets/img/logos/vtu.png" },
  { what: "Bachelor of Engineering, Civil Engineering", note: "Distinction", where: "Visvesvaraya Technological University", place: "Karnataka, India", when: "2016", wes: true, logo: "assets/img/logos/vtu.png" }
];

/* Certifications: paste the credential link into "url" to make the card clickable. */
window.CERTIFICATIONS = [
  { title: "Engineer in Training (E.I.T.)", org: "APEGA", mark: "AP", color: "#0351AB", url: "assets/img/certs/apega-registrant-card.png", linkText: "View registrant card" },
  { title: "Azure Data Fundamentals (DP-900)", org: "Microsoft", mark: "MS", color: "#078DEE", url: "https://www.credly.com/badges/da4077fa-2fe3-41da-8f46-0eb3a5c738fc/linked_in_profile" },
  { title: "Certified Data Scientist (CDS DS2050)", org: "IABAC", mark: "IA", color: "#7635DC", url: "https://iabac.org/certifications/verify-certificate?certNum=IAB1120171831" },
  { title: "Educational Credential Assessment (ECA)", org: "World Education Services (WES)", mark: "WES", color: "#118D57", url: "https://badges.wes.org/Evidence?i=59d228dc-879f-4a75-a5c8-8918b73668f0&type=ca" }
];

/* Three groups at a time, turning every 5 seconds; order them in sets of three. The tallest card sets the height. */
window.SKILLS = [
  { group: "Generative AI and RAG", items: ["RAG", "LangChain", "LlamaIndex", "Gemini 2.5 Flash", "OpenAI GPT-4o", "Claude API", "Qdrant", "Pinecone", "AstraDB", "LlamaParse", "Embeddings", "Chunking strategy", "Prompt engineering", "Structured output (Pydantic)", "Multimodal LLMs", "RAG evaluation (DeepEval)", "Hugging Face", "Ollama"] },
  { group: "Agentic AI", items: ["LangGraph", "ReAct agents", "Tool calling", "Text-to-SQL", "State graphs", "Conversation memory", "Semantic views", "Human-in-the-loop review", "Grounding and citations", "Prompt injection defence", "Agent audit logging"] },
  { group: "Machine learning", items: ["scikit-learn", "TensorFlow / Keras", "PyTorch", "XGBoost", "CNNs", "Ensembles", "Transfer learning (YAMNet, Xception)", "Time series (ARIMA)", "Regression", "Hypothesis testing", "Clustering", "Feature selection", "Class imbalance", "Model evaluation"] },
  { group: "Azure and Databricks", items: ["Azure ML", "Azure Databricks", "Databricks SQL Warehouse", "Delta Lake", "PySpark", "Azure Synapse", "Azure Functions", "Azure Blob Storage", "Azure Custom Vision", "Cosmos DB (MongoDB API)"] },
  { group: "AWS and DevOps", items: ["AWS EC2", "Amazon ECR", "Amazon S3", "CloudFormation", "Systems Manager", "Secrets Manager", "IAM with OIDC", "Docker", "Docker Compose", "GitHub Actions", "CI/CD", "Git", "pytest"] },
  { group: "System design", items: ["REST API design", "Model serving", "Asynchronous jobs", "Event-driven processing", "Idempotent pipelines", "Checkpointing", "Caching", "Rate limiting", "Retries and backoff", "Data contracts", "Monitoring and logging", "Rollback", "Cost-aware design", "VNet isolation", "Least privilege", "OAuth2"] },
  { group: "Databases and applications", items: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "Medallion architecture", "ETL pipelines", "FastAPI", "Next.js", "Streamlit", "Microsoft Graph API"] },
  { group: "BI and geospatial", items: ["Power BI", "Power BI Service", "Custom connectors", "Dataverse", "Matplotlib", "Seaborn", "Plotly", "GeoPandas", "Shapely", "GDAL", "GeoJSON", "QGIS", "OpenStreetMap (osmnx)", "Folium", "Spatial indexing"] },
  { group: "Languages", items: ["Python", "SQL", "R", "SAS", "TypeScript", "DAX", "Power Query (M)", "MATLAB"] }
];

/* kind: "production" (professional work), "personal", "academic" (older projects, listed under Other ML projects) */
window.PROJECTS = [
  /* ---------------- Professional work ---------------- */
  {
    id: "noise-event-classifier", deployed: true,
    title: "Comprehensive Sound Survey (CSS) Classifier",
    kind: "production", org: "",
    domains: ["genai"],
    tags: ["Deep learning", "Multimodal LLM", "Audio classification", "CNN ensemble", "Transfer learning", "Class imbalance", "Signal processing", "Prompt engineering", "Full-stack ML"],
    summary: "Audio classification for noise compliance surveys: a CNN ensemble, then a Gemini 2.5 Flash multimodal service, that detects traffic, wildlife, weather and human activity in long field recordings and removes hundreds of analyst hours per survey cycle.",
    problem: "Oil and gas facilities must show that their noise stays within regulatory limits. Each survey records days to weeks of continuous audio, and every event that is not the facility, such as traffic, wildlife, wind, rain or voices, has to be excluded before ambient sound levels (LAeq) can be reported. Manual review took hundreds of analyst hours per survey cycle and varied between analysts, which put cost, turnaround and regulatory defensibility at risk.",
    built: [
      "Assembled 84,252 labelled five-second clips across 5 classes from in-house studies and public sets (ESC-50, FSD50K and others), with a roughly 7:1 class imbalance.",
      "Tried YAMNet transfer learning (below the 80% bar) and a single CNN on log-Mel spectrograms (about 20% test accuracy; it collapsed onto the majority class).",
      "Diagnosed the failure as class imbalance, not model capacity, and shipped a 10-model bagged CNN ensemble, each member trained on its own class-balanced 31,500-clip subset, combined by majority vote.",
      "Replaced the 5-class ceiling with a Gemini 2.5 Flash service: Pydantic schema, a controlled 258-label AudioSet vocabulary, measured acoustic context in the prompt, low temperature, a retry taxonomy and chunk stitching.",
      "Analysts review and correct every segment in a FastAPI and Next.js app over Azure Blob Storage; corrections are stored apart from raw model output."
    ],
    results: [
      "Ensemble: 95.3% accuracy on 4,730 held-out clips, with precision and recall above 0.90 in every class (up from 0.10–0.30).",
      "Label vocabulary grew from 5 classes to 258 controlled labels, with deterministic, auditable output."
    ],
    impact: "Cut manual event-review effort by about 95% and made per-project review viable across a 100+ project portfolio without adding analysts.",
    stack: ["Python", "TensorFlow/Keras", "YAMNet", "librosa", "Gemini 2.5 Flash", "Pydantic", "FastAPI", "Next.js", "TypeScript", "Azure Blob Storage"],
    flow: `flowchart LR
  A[Field recordings] --> B[Log-Mel spectrograms]
  B --> C1[YAMNet: below 80% bar]
  B --> C2[Single CNN: majority-class collapse]
  B --> D[10 class-balanced CNNs]
  D --> E[Majority vote: 95.3%]
  A --> F[Gemini 2.5 Flash + acoustic context]
  F --> G[Schema check, 258 labels]
  G --> H[Analyst review app]
  H --> I[Report engine]`,
    arch: `flowchart LR
  subgraph Field[Field survey]
    M[Sound level meter WAV + level logs]
  end
  subgraph App[Analyst web application]
    UI[Next.js dashboard]
    API[FastAPI backend, background job per run]
  end
  subgraph Azure[Azure]
    B[(Blob Storage: audio, results, corrections)]
  end
  G[Gemini 2.5 Flash API]
  M --> UI --> API
  API <--> B
  API -- chunk + acoustic context --> G
  G -- schema-validated JSON --> API
  API --> Q[Stitch, QC, LAeq annotation]
  Q --> X[Marker CSV export]
  X --> R[Report engine]`,
    talking: "The value was not the accuracy number. A compliance determination stopped depending on which analyst happened to listen to the recording.",
    hideSource: true,
    slots: ["Screenshot of the analyst review screen with sample data or blurred labels", "Confusion matrix of the 10-model ensemble"]
  },
  {
    id: "auc-rag-assistant",
    title: "Regulatory RAG assistant over 17,000+ AUC filings",
    kind: "production", org: "",
    domains: ["genai"],
    tags: ["Generative AI", "RAG", "LangChain", "OpenAI", "Vector search", "Web scraping", "Streamlit"],
    summary: "Made Alberta Utilities Commission noise precedent searchable in plain English, with every answer cited to a proceeding.",
    problem: "Every noise impact assessment needs regulatory precedent. Getting it meant emailing the Alberta Utilities Commission and waiting, often several days, for a manual search. The AUC has no semantic search over its own filings.",
    built: [
      "Scraped the AUC eFiling portal for noise proceedings, enriched each with proceeding metadata, and joined the two by a regex-extracted proceeding number so answers can be attributed.",
      "Authenticated against the ASP.NET portal (VIEWSTATE handling) to fetch login-gated PDFs, with an idempotency table so re-runs skip finished documents.",
      "Chunked text with LangChain, embedded with OpenAI and stored in AstraDB; answers are generated from retrieved chunks in a Streamlit chat app.",
      "Wrote the system prompt as the anti-hallucination layer: exact decimal precision from the source, no invented locations, and a citation to the document and proceeding."
    ],
    results: [
      "Four architectures tried, three abandoned with a stated reason: Azure Cognitive Search (retrieval quality), Azure packaged RAG (estimated CAD 2,000–3,000 per month), open-source Llama (answer precision).",
      "Shipped OpenAI + AstraDB + LangChain on per-token pricing with no cluster to run."
    ],
    impact: "Precedent research went from several days of waiting on the regulator to seconds, and the prototype became the basis for a wider internal knowledge base.",
    stack: ["Python", "LangChain", "OpenAI", "AstraDB", "PyPDF2", "Streamlit", "pandas"],
    flow: `flowchart LR
  A[AUC eFiling portal] --> B[Scrape + metadata join]
  B --> C[Authenticated PDF fetch]
  C --> D[Text + chunking]
  D --> E[OpenAI embeddings]
  E --> F[(AstraDB vectors)]
  Q[Staff question] --> R[Similarity search]
  F --> R
  R --> S[Grounded prompt]
  S --> T[Answer with proceeding citation]`,
    arch: `flowchart LR
  subgraph Ingest[Offline ingestion notebook]
    S[Portal scraper + metadata join] --> L[Authenticated PDF session]
    L --> T[PyPDF2 text + chunking]
    T --> E[OpenAI embeddings]
    E --> K[(processed_pdfs log)]
  end
  subgraph Store[Serverless vector store]
    V[(AstraDB vector table)]
  end
  subgraph Query[Streamlit chat app]
    U[Staff question] --> RET[LangChain retriever]
    RET --> P[Grounded system prompt]
    P --> O[OpenAI chat model]
    O --> A[Answer + proceeding citation]
  end
  E --> V
  V --> RET`,
    talking: "Each rejected architecture has a specific diagnosis. This is a cost and quality decision story, not a tool list.",
    note: "Internal prototype. Source code is private.",
    slots: ["Screenshot of the Streamlit chat with a sample cited answer"]
  },
  {
    id: "equipment-records-pipeline", deployed: true,
    title: "ISO 14224 equipment records pipeline for a 15-year survey archive",
    kind: "production", org: "",
    domains: ["dataeng"],
    tags: ["Data engineering", "ETL", "LLM", "Pydantic", "MongoDB", "Geospatial", "Data quality"],
    summary: "Turned fifteen years of free-text oil and gas field surveys into one canonical, linked record per physical asset.",
    problem: "Fifteen years of facility surveys sat in mobile survey apps and spreadsheets as loose, per-visit records. Comparing equipment across facilities, modelling sound power and training classifiers all need one de-duplicated record per asset, linked to its evidence.",
    built: [
      "Mapped every record into a six-tier hierarchy aligned to ISO 14224: category (11), class (107), facility layout, package, subunit and component.",
      "Made every write an upsert on the source system's own record id, so the pipeline is re-runnable and repeat visits update one record instead of creating several.",
      "Used an LLM only for two ambiguous semantic tasks, facility-type matching and category inference, under a strict JSON schema that returns null rather than guessing. Everything else is deterministic Python.",
      "Inferred GeoJSON shapes for sound sources from whatever dimensions surveyors recorded, and expanded multi-quantity records into numbered components.",
      "Wrote transformed rows to resumable files with a failed-rows log, processing one facility at a time with a count check after each batch."
    ],
    results: [
      "One facility alone produced 392 hierarchy documents (27 packages, 47 subunits, 317 components).",
      "Every photo, video, audio file and sound-level measurement stays linked to the equipment node it was taken on."
    ],
    impact: "Built the equipment backbone that the company's predictive sound-power and classification work depends on.",
    stack: ["Python", "Pydantic", "LLM structured output", "MongoDB", "Azure Blob Storage", "GeoJSON"],
    flow: `flowchart TB
  A[Survey app exports] --> B[Source adapters]
  X[Excel and CSV archives] --> B
  B --> C{Ambiguous text?}
  C -- yes --> D[LLM, JSON schema, null if unsure]
  C -- no --> E[Deterministic transforms]
  D --> F[ISO 14224 hierarchy]
  E --> F
  F --> G[Upsert on source record id]
  G --> H[(Canonical asset store)]
  G --> I[Failed-rows log for retry]`,
    arch: `flowchart LR
  subgraph Sources[Sources]
    F[Field survey platform API]
    X[Excel and CSV archives]
  end
  subgraph ETL[Python ETL, one facility per batch]
    A[Source adapters + Pydantic schema]
    L[LLM structured output, null if unsure]
    U[Upsert on source record id]
    LOG[Resumable files + failed-rows log]
  end
  subgraph Azure[Azure]
    DB[(Cosmos DB Mongo API: test and prod)]
    BL[(Blob Storage: photos, video, WAV)]
  end
  F --> A
  X --> A
  A --> L --> U
  A --> U
  U --> DB
  U --> LOG
  F -- media, upload if absent --> BL
  DB --> P[Platform analytics and classifiers]`,
    talking: "The point was one canonical record per physical asset, not one per visit. The natural-key upsert is what makes that true.",
    note: "Facility names and client data are confidential.",
    slots: ["Diagram or screenshot of one package's hierarchy (anonymized)"]
  },
  {
    id: "transportation-noise-pipeline", deployed: true,
    title: "Transportation noise monitoring pipeline",
    kind: "production", org: "",
    domains: ["stats"],
    tags: ["Python", "Automation", "Time series", "Regulatory analytics", "Data visualization"],
    summary: "Turned one analyst day of Excel work per monitoring site into a 5-minute parameterized run for road and rail noise programs.",
    problem: "Alberta municipal and provincial clients run multi-year road and rail noise programs. Each site meant percentiles, hourly pivots, event exclusions and charts built by hand in Excel, about one analyst working day per site, with results that differed by analyst.",
    built: [
      "One parameterized notebook: edit a short block at the top (project, folder, start and end time) and every cell below produces the report's tables and figures.",
      "Second-by-second event isolation: expanded each marker interval to one row per second over a full scaffold, so only traffic and train noise feed the statistics.",
      "Energetic (logarithmic) averaging throughout, regulatory peak-hour L10 search, and fixed chart scales so sites and years compare on sight.",
      "Encoded the different municipal criteria (Leq(24) versus peak-hour L10 on truck routes) directly into the output."
    ],
    results: [
      "About 1 analyst day to about 5 minutes per site; on one 7-location program, roughly 7 analyst days to about 35 minutes.",
      "Same output whoever runs it, which makes year-over-year comparison across monitoring cycles credible."
    ],
    impact: "Became the reference implementation for the company's transportation noise product, which now generates multi-site client reports with version history and QA roles.",
    stack: ["Python", "pandas", "NumPy", "Matplotlib", "Jupyter"],
    flow: `flowchart LR
  A[Sound level meter logs] --> B[Vendor-specific readers]
  M[Event markers] --> C[Per-second expansion]
  B --> D[1-second scaffold]
  C --> D
  D --> E[Keep traffic and train only]
  E --> F[Leq, L10, peak hour]
  F --> G[Compare with criteria]
  G --> H[Tables and figures per site]`,
    arch: `flowchart LR
  subgraph Field[Field]
    SLM[Type 1 sound level meters] --> EX[Level logs + event markers]
  end
  subgraph Analysis[Parameterized notebook]
    P[Parameter block per site] --> RUN[Isolation, statistics, figures]
  end
  subgraph Platform[Company platform]
    ING[Data ingestion]
    RPT[Multi-site report generation]
    QA[Versioning + QA roles]
  end
  EX --> P
  RUN -- logic ported --> ING
  EX --> ING --> RPT --> QA --> CL[Client deliverable]`,
    talking: "The fix was recognising that event markers describe intervals, not points, and expanding them second by second.",
    note: "Client names withheld.",
    slots: ["A sample day/night level chart from the pipeline (with location removed)"]
  },
  {
    id: "stampede-soundscape",
    title: "Calgary Stampede soundscape monitoring",
    kind: "production", org: "",
    domains: ["stats"],
    tags: ["Geospatial", "Generative AI", "Audio", "Folium maps", "Data engineering", "Field research"],
    summary: "Mapped festival noise block by block from a bicycle and found concerts in a week of raw audio without anyone listening to it.",
    problem: "How loud is the Stampede for downtown residents, where is it loudest, and can concerts and fireworks be picked out of days of continuous audio automatically? This was applied research outside the firm's usual industrial setting.",
    built: [
      "Three collection modes: two fixed balcony stations logging every second, a meter and GPS tracker on a bicycle over four nights including a control night, and about 70 phone videos as ground truth.",
      "Joined GPS (Cocoa epoch in SQLite) to 1-second acoustic logs on exact seconds: 7,551 of 7,710 points matched, unmatched points dropped rather than interpolated.",
      "Ran the Gemini audio classifier end to end with a learned ambient floor and a +6 dB deviation gate.",
      "Built a self-contained interactive HTML heatmap with per-trip, A- and C-weighted layers and a 5th–95th percentile colour scale."
    ],
    results: [
      "About 125 hours and 449,606 one-second readings at the downtown station; daily average rose 5.3 dB (70.4 to 75.7 dBA) across the festival week.",
      "On one 75-minute roving trip, 225 of 420 segments were flagged as non-background events, including a 317-second live music segment."
    ],
    impact: "The self-funded pilot led to a paid monitoring engagement.",
    stack: ["Python", "pandas", "SQLite", "Folium", "Gemini 2.5 Flash"],
    flow: `flowchart LR
  A[Balcony stations] --> D[1-second level logs]
  B[Bike meter + GPS] --> E[Exact-second join]
  D --> F[Daily energetic averages]
  E --> G[Interactive heatmap]
  D --> H[Gemini classifier]
  H --> I[Event segments: music, speech, vehicles]
  V[Phone videos] --> J[Qualitative ground truth]`,
    talking: "The failure worth telling: video metadata was stripped when files were shared over a messaging app, so formal video-to-audio validation was not possible.",
    note: "",
    slots: ["Screenshot of the bicycle heatmap", "Daily level chart from the balcony station"]
  },
  {
    id: "pump-station-root-cause",
    title: "Pump station noise complaints: root-cause statistics",
    kind: "production", org: "",
    domains: ["stats"],
    tags: ["Statistics", "Regression", "Hypothesis testing", "ANOVA", "Data engineering", "Stakeholder communication"],
    summary: "Explained 205 resident complaints at a pipeline pump station in central Alberta, and turned the regression into pump scheduling rules.",
    problem: "Two nearby residences filed 205 complaints in 545 days. The operator needed evidence on which pumps mattered, whether weather changed loudness, and what operating changes would help without stopping production.",
    built: [
      "Joined five sources with inconsistent timestamps: complaint emails, pump logs, calibrated meter data, weather and SCADA pressure.",
      "Solved the join by treating pump status as an interval state (start ≤ complaint ≤ stop) after exact-match and nearest-time joins left gaps.",
      "Kept two independent models: one on subjective complaints over 545 days, one on objective meter data over about 45 days, so agreement between differently biased data carries weight.",
      "Escalated from t-tests and Welch's t-test to ANOVA on wind direction and OLS regression, chosen for coefficient-level interpretability."
    ],
    results: [
      "Pump-1 was the largest single effect; colder, drier, windier conditions raised loudness; condensate was louder than crude at the fence line (Welch's t = −14.2).",
      "Complaint model R² = 0.40, reported with its limits (short pump-log window, no interaction terms)."
    ],
    impact: "Delivered as plain operating rules (prefer Pump-2, avoid condensate in cold, dry, windy NW conditions, avoid running both pumps together): a scheduling change, not a capital project.",
    stack: ["Python", "pandas", "statsmodels", "SciPy", "Matplotlib"],
    flow: `flowchart LR
  A[Complaint emails] --> J[Interval join]
  B[Pump logs] --> J
  C[Meter LAeq] --> K[Model B: measured level]
  D[Weather] --> J
  D --> K
  J --> L[Model A: perceived loudness]
  L --> M{Do both agree?}
  K --> M
  M --> N[Operating rules for the client]`,
    talking: "Why OLS and not gradient boosting: the deliverable was a sentence like 'each 1 kph of wind adds X dB'. A tree ensemble cannot give that.",
    note: "Client and site anonymized.",
    slots: ["Wind rose or coefficient plot (anonymized)"]
  },
  {
    id: "sound-power-data-engineering",
    title: "Sound level archive recovery and sound power engine",
    kind: "production", org: "",
    domains: ["stats"],
    tags: ["Data engineering", "Feature selection", "Physics-based modelling", "TypeScript", "Lasso"],
    summary: "Recovered 13,863 measurements from a software-locked instrument format and rebuilt the sound pressure to sound power calculation as one typed function.",
    problem: "More than 18,000 equipment measurements from 300+ projects sat in a vendor's proprietary format across three 8 TB drives. The vendor software exports one project at a time, so none of it was queryable or usable for modelling.",
    built: [
      "Built a folder structure that the vendor software reads as one project, with rename-on-copy so per-project file numbering could not overwrite recordings.",
      "Reimplemented the SPL to PWL conversion for eleven source geometries as a type-safe function that propagates null instead of returning a plausible wrong number.",
      "Kept per-band values (octave and third-octave) and logarithmic summation for co-located sources.",
      "Ran correlation, stepwise and Lasso feature selection; all three converged on the same physical drivers of equipment sound power."
    ],
    results: [
      "4,860 reconnaissance and 9,003 diagnostic measurements exported, with 7,000+ images linked.",
      "300+ one-at-a-time export sessions replaced by batched runs."
    ],
    impact: "Laid the training data foundation for predicting the sound power of unmeasured equipment, reducing the need for a site visit per equipment change.",
    stack: ["Python", "TypeScript", "pandas", "scikit-learn"],
    flow: `flowchart LR
  A[3 x 8 TB drives] --> B[Discover project folders]
  B --> C[Rename-on-copy batch layout]
  C --> D[Vendor batch export]
  D --> E[Unified measurement table]
  E --> F[SPL to PWL by geometry]
  F --> G[Feature selection x3]
  G --> H[Sound power prediction base]`,
    talking: "Defaulting a missing area to zero produced a number that looked valid and was not. Propagating null made bad data visibly unusable.",
    note: "",
    slots: []
  },
  {
    id: "noise-triangulation",
    title: "Noise source triangulation with ordinary field loggers",
    kind: "production", org: "",
    domains: ["stats"],
    tags: ["Signal processing", "Optimization", "Geospatial", "Audio", "Least squares"],
    summary: "Located where a sound came from using three or more unsynchronized meters placed hundreds of metres apart.",
    problem: "Classification says what a sound is. Regulators and complainants then ask where it came from: the compressor to the north or the highway to the east? A single meter cannot answer that.",
    built: [
      "Streamed RMS energy envelopes so multi-gigabyte recordings stay tractable.",
      "Aligned sensors by cross-correlation, then fitted per-sensor offset and drift from confirmed shared events to self-calibrate the clocks.",
      "Accepted an event only when timing overlap and a hard log-Mel cosine-similarity gate (0.80) passed at every sensor.",
      "Solved 3-D position by bounded nonlinear least squares on time differences of arrival, with RMS residual reported as a confidence filter."
    ],
    results: [
      "Works with N ≥ 3 ordinary loggers and any GPS layout, with no microphone array or hardware sync.",
      "Each located source is mapped with its residual, so weak fits are filtered rather than reported as fact."
    ],
    impact: "Extended the survey deliverable from what the sound is to where it came from, which is the recurring follow-up question on complaint files.",
    stack: ["Python", "NumPy", "SciPy", "librosa", "Folium"],
    flow: `flowchart LR
  A[Recorder 1..N] --> B[RMS envelopes]
  B --> C[Cross-correlation alignment]
  C --> D[Event detection]
  D --> E{Timing and spectral match at every sensor?}
  E -- no --> X[Drop event]
  E -- yes --> F[Clock drift self-calibration]
  F --> G[TDOA least squares]
  G --> H[Source on map + residual]`,
    talking: "One millisecond of timing error is about 0.34 m of position error, which is why clock calibration matters more than it sounds.",
    note: "",
    slots: ["Map of sensors and located sources (anonymized)"]
  },
  {
    id: "streetlight-traffic-classification",
    title: "Traffic volume API for AER Directive 038 screening",
    kind: "production", org: "",
    domains: ["stats"],
    tags: ["API integration", "Geospatial", "Regulatory analytics", "QGIS", "GeoJSON"],
    summary: "Encoded the Alberta Energy Regulator's 'heavily travelled road' rule into an on-demand traffic data pull for any road segment.",
    problem: "Under AER Directive 038, a road averaging at least 10 vehicles per hour at night changes which noise criteria apply. Published traffic tables are often missing for rural energy sites, and physical counts are slow and costly.",
    built: [
      "Defined the area as a point and radius, checked licensed months and estimated segment counts before spending API quota.",
      "Pulled hourly night-window volumes with one request per hour behind a shared paginator, within the vendor's rate limit.",
      "Computed the night-time hourly average and the yes/no classification on every row, keeping probe sample count as a confidence signal.",
      "Wrote GIS-ready GeoJSON that loads straight into QGIS."
    ],
    results: [
      "A reproducible regulatory determination for any segment, including rural roads with no published counts."
    ],
    impact: "Replaced manual table lookups and commissioned counts for a screening-level question, and gave noise reports an independent traffic evidence stream.",
    stack: ["Python", "REST API", "GeoPandas", "QGIS"],
    flow: `flowchart LR
  A[Point + radius] --> B[Check licensed months]
  B --> C[Estimate segments and quota]
  C --> D[Hourly night-window pulls]
  D --> E[Average vehicles per hour]
  E --> F{At least 10 per hour?}
  F --> G[Classified GeoJSON for QGIS]`,
    talking: "Near the threshold with a low probe count, the pipeline surfaces the uncertainty instead of hiding it.",
    note: "",
    slots: []
  },
  {
    id: "solar-land-screening", deployed: true, hidden: true,
    title: "Solar farm land screening: soil and LSRS serverless ETL",
    kind: "production", org: "",
    domains: ["dataeng"],
    tags: ["Geospatial", "Azure Functions", "Serverless", "ETL", "MongoDB", "GeoPandas"],
    summary: "Joined two government land datasets into a per-parcel agricultural suitability verdict with its soil evidence, on a schedule.",
    problem: "After Alberta paused approvals of large renewables on high-quality farmland, developers needed a defensible per-parcel answer on land quality. The rating and the soil evidence lived in two government datasets nobody had joined.",
    built: [
      "Prototyped the spatial join in Jupyter with a GeoPandas overlay on a small slice to validate the logic.",
      "Re-engineered it as a timer-triggered Azure Function that shortlists candidate soil polygons per parcel with a spatial index and writes each parcel to MongoDB immediately, to fit a consumption-plan memory budget.",
      "Scrapes both government index pages on each run so new releases are picked up."
    ],
    results: [
      "Each parcel carries both the suitability rating and the depth-wise soil evidence a reviewer would cite."
    ],
    impact: "Replaced a repeated manual GIS cross-reference with a persistent, queryable dataset that plugged into the platform's existing layer schema.",
    stack: ["Python", "Azure Functions", "Azure Blob Storage", "GeoPandas", "Shapely", "MongoDB"],
    flow: `flowchart LR
  A[Gov index pages] --> B[Download to Blob]
  B --> C[Parcel layer]
  B --> D[Soil survey polygons]
  C --> E[Per-parcel spatial index shortlist]
  D --> E
  E --> F[Intersect + nest soil horizons]
  F --> G[(MongoDB, 2dsphere)]`,
    arch: `flowchart LR
  T[Timer trigger, yearly] --> FN
  subgraph Azure[Azure]
    FN[Azure Function App, consumption plan]
    BL[(Blob Storage: government archives)]
    DB[(Cosmos DB Mongo API layers, 2dsphere)]
  end
  G[Government index pages] --> FN
  FN -- download --> BL
  BL -- GDAL vsicurl stream --> GP[GeoPandas per-parcel shortlist + intersect]
  FN --> GP
  GP -- one parcel at a time --> DB
  DB --> APP[Siting and screening tools]`,
    talking: "The shipped version is slower than the textbook overlay on purpose: it fits a serverless memory budget and makes progress incrementally.",
    note: "",
    slots: []
  },
  {
    id: "residence-detection", deployed: true,
    title: "Geospatial base layers and vision-based residence detection",
    kind: "production", org: "",
    domains: ["genai"],
    tags: ["Computer vision", "Geospatial", "OpenStreetMap", "Azure", "Data engineering"],
    summary: "Two independent methods, map data and imagery detection, cross-check each other so no nearby residence is missed in a noise assessment.",
    problem: "Almost every assessment starts with an inventory of residences near a facility. A missed one is a missed regulatory receptor. Building that inventory by hand does not scale to hundreds of sites a year.",
    built: [
      "Bulk OpenStreetMap extraction (osmnx over the Overpass API, run in Azure Synapse notebooks) of buildings, water, mines and aviation features for every Canadian province and several Australian states, chunked and checkpointed so failed runs resume.",
      "A custom-trained Azure Custom Vision model, behind a deployed prediction endpoint, scans imagery around each facility located from the public provincial energy registry and re-derives the structures present.",
      "Any detection the map layer does not already know about becomes a flagged candidate for human review."
    ],
    results: [
      "Reported in company program documentation as deployed and in use in active client assessments."
    ],
    impact: "De-risked the first input to most consulting deliverables by giving a second, independent opinion on residence inventories.",
    stack: ["Python", "Azure Synapse", "osmnx", "Azure Custom Vision", "Cosmos DB (Mongo API)", "GeoPandas"],
    flow: `flowchart LR
  A[OpenStreetMap extracts] --> B[Base layer store]
  C[Facility coordinates] --> D[Imagery around site]
  D --> E[Vision detection]
  B --> F{Known to base layer?}
  E --> F
  F -- no --> G[Flagged candidate residence]
  F -- yes --> H[Confirmed receptor]`,
    arch: `flowchart LR
  subgraph Synapse[Azure Synapse notebooks]
    O[osmnx / Overpass extraction] --> C[Chunked, resumable pickles]
    C --> J[Merged GeoJSON layers]
  end
  subgraph Data[Platform data store]
    DB[(Cosmos DB Mongo API, 2dsphere)]
  end
  R[Provincial energy registry] --> F[Facility coordinates]
  F --> I[Imagery around site]
  I --> CV[Azure Custom Vision endpoint]
  J --> DB
  CV --> X{Already in base layer?}
  DB --> X
  X -- no --> FL[Flagged candidate for review]
  X -- yes --> OK[Confirmed receptor]
  FL --> REP[Assessment reports]
  OK --> REP`,
    talking: "Two methods with different failure modes: map data is thin in rural areas, imagery detection is not.",
    note: "Vision model metrics are not published here.",
    slots: []
  },
  {
    id: "sharepoint-migration",
    title: "Cross-tenant SharePoint migration, Canada to Australia",
    kind: "production", org: "",
    domains: ["dataeng"],
    tags: ["Data migration", "Microsoft Graph", "SharePoint REST", "OAuth2", "Resilience engineering", "Python"],
    summary: "Built a resumable pipeline to move Australian client sites into a new Microsoft 365 tenant, a scenario no first-party Microsoft tool covers.",
    problem: "The firm set up a separate Microsoft 365 tenant for its Australian operations to give clients a clean data boundary. SharePoint has no supported way to move site content across tenants, so the Australian sites had to be moved by a custom pipeline.",
    built: [
      "Filtered the site inventory to Australia-tagged sites and drove a per-site loop from it, with a status column as the source of truth.",
      "Created each destination site through Microsoft Graph (Microsoft 365 group, then its SharePoint site) with app-only MSAL tokens per tenant.",
      "Moved files and folder trees with the SharePoint REST API: recursive download from the Canadian tenant, recursive upload to the Australian one, with a chunked path for large files.",
      "Made it survivable over days: skip-if-exists on download and upload, exponential backoff with jitter for 429 and 503 throttling, and a separate failure log."
    ],
    results: [
      "37 of 143 Australia-tagged sites migrated at the point captured, about 709.6 GB of the 1,204.6 GB footprint (59%).",
      "Two failed sites isolated and logged by site code rather than lost."
    ],
    impact: "A working, auditable migration path for a scenario Microsoft does not support, with a status trail another person can pick up and verify.",
    stack: ["Python", "MSAL", "Microsoft Graph", "SharePoint REST", "pandas", "Jupyter"],
    flow: `flowchart LR
  A[Site inventory] --> B[Filter Australia sites]
  B --> C[Create AU site via Graph]
  C --> D[Download from CA tenant]
  D --> E[Upload to AU tenant]
  E --> F{Success?}
  F -- yes --> G[Mark migrated]
  F -- no --> H[Failure log, retry later]`,
    arch: `flowchart LR
  INV[Site inventory workbook] --> NB[Jupyter orchestrator]
  subgraph Auth[Identity]
    MS[MSAL app-only tokens, CA and AU tenants]
  end
  subgraph CA[Canadian tenant]
    SCA[(SharePoint sites)]
  end
  subgraph AU[Australian tenant]
    GR[Microsoft Graph: create group + site]
    SAU[(New SharePoint sites)]
  end
  NB --> MS
  NB -- REST recursive download --> SCA
  NB --> GR --> SAU
  NB -- REST upload, chunked for large files --> SAU
  NB -- status per site --> INV`,
    talking: "Say what it does not preserve before anyone asks: permissions, version history and item metadata were not migrated as built.",
    note: "Snapshot figures from the tracking records. Code is private.",
    slots: []
  },
  {
    id: "leadership-kpi-platform", deployed: true,
    title: "Leadership KPI platform in Power BI with a custom Xero connector",
    kind: "production", org: "",
    domains: ["databricks"],
    tags: ["Power BI", "DAX", "Power Query", "Databricks", "OAuth2", "ETL", "BI"],
    summary: "One live view of revenue, work in progress, receivables and budget across a Canadian and an Australian entity, replacing a manual four-system reconciliation.",
    problem: "Before each leadership meeting, staff pulled exports from four systems (the project platform's MongoDB, Xero for two entities, Dynamics CRM and SharePoint workbooks) and reconciled them by hand.",
    built: [
      "Scheduled Databricks ETL from MongoDB to Delta tables, served through an auto-suspending SQL Warehouse inside an Azure VNet.",
      "Wrote a Power Query custom connector for Xero with OAuth2 PKCE, token refresh and read-only scopes, since Power BI has no native Xero connector.",
      "Flattened Xero's nested report JSON with a repeatable M pattern, and built weekly snapshot trends with a parameterized balance-sheet function.",
      "Designed every KPI as a Value, Target and Trend family so one visual template serves a dozen-plus KPIs."
    ],
    results: [
      "First consolidated Canada and Australia view, across four systems and two charts of accounts."
    ],
    impact: "Leadership answers 'are we on track' from an always-current report instead of a day of reconciliation; overdue receivables are visible before they become a problem.",
    stack: ["Power BI", "DAX", "Power Query (M)", "Azure Databricks", "Delta Lake", "Xero API", "Dataverse"],
    flow: `flowchart LR
  A[(MongoDB)] --> B[Databricks ETL]
  B --> C[Delta + SQL Warehouse]
  D[Xero CA and AU] --> E[Custom OAuth2 connector]
  F[Dynamics CRM] --> G[Dataverse connector]
  H[SharePoint P&L] --> I[Power Query]
  C --> M[One semantic model]
  E --> M
  G --> M
  I --> M
  M --> R[KPI report: value, target, trend]`,
    arch: `flowchart LR
  subgraph VNet[Azure VNet]
    M[(MongoDB)] --> J[Databricks scheduled jobs]
    J --> D[(Delta tables)]
    D --> W[SQL Warehouse, auto-suspend]
  end
  X[Xero CA + AU] --> C[Custom OAuth2 PKCE connector]
  C --> GW[On-premises data gateway]
  DV[Dynamics CRM / Dataverse] --> PB
  SP[SharePoint P&L workbooks] --> PB
  W --> PB[Power BI semantic model]
  GW --> PB
  PB --> S[Power BI Service, workspace roles]
  S --> L[Leadership report]`,
    talking: "A constraint I could not engineer around: Power BI Service only refreshes an uncertified connector through a gateway, so I ran one to satisfy the policy.",
    note: "Financial figures are confidential and not shown.",
    slots: ["Screenshot of the KPI report with figures masked"]
  },

  /* ---------------- Personal projects (private code) ---------------- */
  {
    id: "medrag-clinical-guidelines", deployed: true,
    title: "Clinical Evidence Assistant: RAG over WHO and PubMed for cited answers",
    kind: "personal", org: "Personal project",
    domains: ["genai", "healthcare"],
    tags: ["RAG", "Vector search", "LLM evaluation", "Prompt engineering", "AWS", "CI/CD", "Infrastructure as code", "API design"],
    hideSource: true,
    summary: "A retrieval-augmented generation (RAG) application that answers clinical questions from WHO guidelines and PubMed research articles, with a citation behind every answer.",
    problem: "Clinical guidelines are long, revised often and spread across publishers. The WHO hypertension guideline alone runs to 61 pages, and the recommendation that matters can be a single sentence. Keyword search misses clinical meaning, and a general-purpose LLM answers fluently with no traceable source. Healthcare teams need fast answers they can verify against published evidence before relying on them.",
    built: [
      "Ingestion pipeline: LlamaParse converts WHO guideline PDFs to Markdown with tables and headings intact, and a PubMed reader adds research articles. Every document carries metadata for publisher, specialty and evidence type.",
      "Vector index: 1,024-token chunks embedded with BGE (bge-small-en-v1.5, 384 dimensions) and stored in Qdrant for cosine similarity search.",
      "Grounded generation: GPT-4o mini at temperature 0.1 answers only from the top 8 retrieved chunks. Citations, evidence and disclaimer are attached in code through a typed Pydantic response, so the model cannot invent a source.",
      "Modular architecture: a domain-agnostic RAG core with a clinical plugin, served through FastAPI, a Streamlit interface and a command line tool.",
      "LLM evaluation: a DeepEval harness that scores groundedness, answer relevance and context relevance against a golden dataset.",
      "Cloud deployment: AWS infrastructure as code in CloudFormation (EC2, ECR, S3, Secrets Manager, Systems Manager) and GitHub Actions CI/CD with OIDC authentication, immutable image digests, health checks and automatic rollback."
    ],
    results: [
      "Retrieval benchmark of 13 questions, one per WHO recommendation: 12 found in the top 8 chunks, 11 in the top 3. Tested chunk sizes from 256 to 1,024 tokens in dense and hybrid search before settling on 1,024.",
      "Resolved two failed releases at the root cause: an IAM trust policy that did not match GitHub's OIDC subject format, and a missing production configuration file. The next release passed its health check in about 4 minutes."
    ],
    stack: ["Python", "LlamaIndex", "LlamaParse", "Qdrant", "FastEmbed (BGE)", "OpenAI GPT-4o mini", "Pydantic", "FastAPI", "Streamlit", "DeepEval", "Docker Compose", "nginx", "AWS (EC2, ECR, S3, Systems Manager)", "CloudFormation", "GitHub Actions"],
    flow: `flowchart LR
  A[WHO guideline PDFs] --> B[LlamaParse to Markdown]
  P[PubMed articles] --> M[Metadata tagging]
  B --> M
  M --> C[Chunk + BGE embeddings]
  C --> D[(Qdrant)]
  Q[Clinical question] --> E[Top 8 similarity search]
  D --> E
  E --> F[GPT-4o mini, context only]
  F --> G[Citations attached in code]
  G --> H[Cited answer]`,
    arch: `flowchart LR
  subgraph Release[Release pipeline]
    GH[GitHub Actions: tests and build] -- OIDC role --> ECR[(ECR image by digest)]
    ECR -- Systems Manager --> DEP[Deploy script]
    DEP --> HC{Healthy?}
    HC -- no --> RB[Restore previous release]
  end
  subgraph Host[EC2 host, Docker Compose]
    NG[nginx] --> UI[Streamlit app]
    UI --> API[FastAPI service]
    API --> CORE[RAG core + clinical plugin]
    CORE <--> Q[(Qdrant)]
  end
  HC -- yes --> NG
  U[User] --> NG
  CORE --> LLM[OpenAI API]`,
    talking: "The model writes the answer; the system shows the evidence it was given. The same pattern fits any field where people act on long, authoritative documents, including regulatory filings.",
    slots: ["Screenshot of an answer with its sources and evidence", "Screenshot of a green release run"]
  },
  {
    id: "cold-chain-logistics-assistant", deployed: true,
    title: "Logistics Operations Agent: Text-to-SQL and RAG for corrective action",
    kind: "personal", org: "Personal project",
    domains: ["genai"],
    tags: ["Agentic AI", "LangGraph", "Text-to-SQL", "RAG", "Tool calling", "Database security", "AWS", "CI/CD"],
    hideSource: true,
    summary: "An agentic AI assistant that answers refrigerated freight questions in plain English by chaining Text-to-SQL, retrieval over operating procedures and live weather data.",
    problem: "Temperature excursions spoil perishable freight, and the information needed to respond is scattered. Fleet telemetry sits in legacy SQL Server databases with no API, reporting is limited to static dashboards, and corrective actions are buried in standard operating procedures (SOPs). Each new question waits on an engineer to write SQL and a dispatcher to look up the rule, which delays the response and raises the risk of cargo loss and missed compliance steps.",
    built: [
      "Agent orchestration: a LangGraph state graph running a ReAct loop (reason, call a tool, observe, repeat) with tool calling and checkpointed conversation memory.",
      "Text-to-SQL: the LLM writes T-SQL against a semantic view that maps cryptic legacy columns to readable names. SQL errors return to the agent, so it corrects its own query.",
      "RAG over SOPs: BGE-M3 embeddings (1,024 dimensions) in a Pinecone serverless index, fed by an incremental pipeline for Markdown, text, PDF, CSV and Excel with hash-based change detection and deletion sync.",
      "Database security: a least-privilege SQL login that can read one view and is explicitly denied the raw tables, so prompt injection cannot change or delete fleet data.",
      "Observability: every reasoning step and tool call is written to a SQL audit log, and the Streamlit console shows the generated SQL and raw tool output.",
      "Cloud deployment: two AWS EC2 nodes isolated by security groups, SQL Server in Docker with a persistent volume, Streamlit under systemd, and controlled releases through GitHub Actions."
    ],
    results: [
      "Asked about loads near Los Angeles, the agent chained all three tools on its own: it found cargo at −8.3 °C in warm weather, identified over-cooling as the likely fault and returned the corrective action with an SOP citation.",
      "Profiling 32,065 telemetry records against the SOP thresholds showed that 48% would trigger a manager escalation, which flagged alert fatigue as a risk and threshold calibration as the first step before rollout."
    ],
    stack: ["Python", "LangGraph", "LangChain", "DeepSeek", "SQL Server 2022", "Pinecone", "BGE-M3 (Hugging Face)", "SQLAlchemy", "Streamlit", "Docker", "AWS EC2", "systemd", "GitHub Actions"],
    flow: `flowchart LR
  Q[Dispatcher question] --> R{LangGraph ReAct agent}
  R -- telemetry --> S[Text-to-SQL]
  R -- procedure --> P[RAG over SOPs]
  R -- conditions --> W[Weather API]
  S --> R
  P --> R
  W --> R
  R -- enough evidence --> A[Cited answer and action]`,
    arch: `flowchart LR
  U[Dispatcher] --> UI
  subgraph App[App node, EC2]
    UI[Streamlit console] --> AG[LangGraph agent]
  end
  subgraph Data[Data node, EC2, not public]
    V[Semantic view, read-only login] --> DB[(SQL Server: fleet telemetry)]
    AU[(Audit table)]
  end
  AG -- Text-to-SQL --> V
  AG -- retrieval --> PC[(Pinecone: procedures)]
  AG -- REST --> WX[Weather API]
  UI -- every step --> AU
  SOP[SOP documents] -- incremental sync --> PC`,
    talking: "Guardrails belong in the database, not the prompt. A permission denied by SQL Server holds no matter what the LLM is persuaded to write.",
    slots: ["Screenshot of the console with tool traces expanded"]
  },

  {
    id: "crypto-research-platform",
    title: "Crypto market data platform and strategy research",
    kind: "personal", org: "Personal project",
    domains: ["personal"],
    tags: ["Data engineering", "PostgreSQL", "MongoDB", "Backtesting", "FinBERT", "LLM", "Time series", "Research integrity"],
    summary: "Built a 45-table market data platform with walk-forward-safe reads, then tested three families of trading edge and documented why each failed.",
    problem: "Can a solo operator with retail costs find a durable trading edge in liquid crypto markets? Answering honestly needs clean, leak-free data first.",
    built: [
      "PostgreSQL and MongoDB platform: 45 tables across 9 data layers, about 20 historical importers, a real-time Binance WebSocket ingestor and gap backfill.",
      "A cutoff-aware DataService so backtests cannot read data from the future.",
      "Tested an ML, FinBERT and LLM sentiment ensemble, a 16-setup rules system with a meta-filter, and a delta-neutral funding carry strategy against anti-overfitting gates."
    ],
    results: [
      "All three directions were concluded non-viable: the edge that can be found is smaller than retail cost and decaying. Each verdict is recorded with its evidence."
    ],
    impact: "Shows the discipline to kill a hypothesis with evidence rather than ship an overfit backtest. The data platform remains reusable.",
    stack: ["Python", "PostgreSQL", "MongoDB", "pandas-ta", "FinBERT", "Ollama", "pytest"],
    flow: `flowchart LR
  A[Exchange, macro, on-chain, sentiment feeds] --> B[~20 importers + live ingestor]
  B --> C[(Postgres 45 tables + Mongo)]
  C --> D[Cutoff-aware DataService]
  D --> E[Strategy backtests]
  E --> F{Pass anti-overfit gates?}
  F -- no --> G[Documented NO-GO]`,
    talking: "Early backtests looked good mostly because the bot sat in cash through a crash. Recognising that was the turning point.",
    note: "Code is private and available on request.",
    slots: []
  },



  /* ---------------- Earlier projects on GitHub ---------------- */
  {
    id: "skin-cancer-cnn",
    title: "Skin cancer classification with deep CNNs",
    kind: "academic", org: "Langara College capstone (team of 3)",
    domains: ["healthcare"], area: "Medical imaging",
    tags: ["Deep learning", "CNN", "Computer vision", "Transfer learning", "Xception", "Image preprocessing", "Ensembles"],
    summary: "Classified dermatoscopic images into 7 and 8 skin lesion categories with a 10-model CNN ensemble and Xception transfer learning.",
    problem: "Classify dermatoscopic skin lesion images from two ISIC challenge datasets (one with 10,015 images in 7 classes, one with 8 classes) into their diagnostic categories.",
    built: [
      "Preprocessing: augmentation, resizing, normalization, cropping and hair removal with the DullRazor algorithm.",
      "Ensemble of 10 base CNNs adapted from a published architecture, which improved accuracy by about 15% over a single base model.",
      "Transfer learning with Xception on the 8-class dataset."
    ],
    results: [
      "96% validation accuracy on the 7-class task with the ensemble."
    ],
    impact: "",
    stack: ["Python", "TensorFlow/Keras", "OpenCV", "Xception"],
    flow: `flowchart LR
  A[ISIC images] --> B[Hair removal, crop, resize]
  B --> C[Augmentation]
  C --> D[10 base CNNs]
  D --> E[Ensemble vote]
  C --> F[Xception transfer learning]
  E --> G[7-class prediction]
  F --> H[8-class prediction]`,
    repo: "https://github.com/ghayaas2995/skin-cancer-classification-with-Deep-Convolutional-Neural-Networks",
    slots: ["Sample lesion images before and after hair removal"]
  },
  {
    id: "acute-pancreatitis-pex",
    title: "Plasma exchange versus standard care in acute pancreatitis",
    kind: "academic", org: "Langara College",
    domains: ["healthcare"], area: "Clinical statistics",
    tags: ["Statistics", "R", "Missing data", "MICE", "Regression", "LDA", "KNN"],
    summary: "Compared plasma exchange therapy with ministry guidelines using 165 Vietnamese patient records with 195 variables and heavy missingness.",
    problem: "Did plasma exchange (PEX) change outcomes for acute pancreatitis patients? The data was small, high-dimensional, inaccurate in places and recorded in Vietnamese.",
    built: [
      "Translated every feature name and studied the treatment course to understand each variable.",
      "Classified missingness as MCAR, MAR or MNAR, then compared multivariate imputation with MICE, Amelia and missForest.",
      "Built regression, linear discriminant analysis and KNN models."
    ],
    results: [
      "PEX treatment was associated with significantly fewer days of hospitalization."
    ],
    impact: "",
    stack: ["R", "mice", "Amelia", "missForest"],
    flow: `flowchart LR
  A[165 records, 195 vars] --> B[Translate + clean]
  B --> C[Missingness: MCAR, MAR, MNAR]
  C --> D[MICE, Amelia, missForest]
  D --> E[Regression, LDA, KNN]
  E --> F[Hospital stay finding]`,
    repo: "https://github.com/ghayaas2995/Acute-pancreatitis-PEX-treatment-analysis",
    slots: []
  },
  {
    id: "flu-vaccine-prediction",
    title: "Predicting H1N1 and seasonal flu vaccine uptake",
    kind: "academic", org: "DrivenData competition",
    domains: ["healthcare"], area: "Public health",
    tags: ["Classification", "SMOTE", "Feature selection", "Hyperparameter tuning", "Public health"],
    summary: "Predicted whether people received H1N1 and seasonal flu vaccines from their background, opinions and health behaviours.",
    problem: "DrivenData's Flu Shot Learning challenge: two binary targets (H1N1 and seasonal vaccine) from survey responses.",
    built: [
      "Handled class imbalance with SMOTE.",
      "Ran feature selection and hyperparameter optimization for the classifiers."
    ],
    results: [],
    impact: "",
    stack: ["Python", "scikit-learn", "imbalanced-learn"],
    flow: `flowchart LR
  A[Survey features] --> B[Encoding + imputation]
  B --> C[SMOTE]
  C --> D[Feature selection]
  D --> E[Tuned classifiers]
  E --> F[H1N1 and seasonal predictions]`,
    repo: "https://github.com/ghayaas2995/vaccine-prediction",
    slots: []
  },
  {
    id: "covid-indonesia-powerbi",
    title: "COVID-19 trends in Indonesia: Power BI dashboard",
    kind: "academic", org: "Langara College",
    domains: ["healthcare"], area: "Public health BI",
    tags: ["Power BI", "Dashboards", "Public health", "Data visualization"],
    summary: "Province-level COVID-19 dashboard (21,760 observations, 38 variables) with recommendations for health policy makers.",
    problem: "Where did COVID-19 hit Indonesia hardest, and what should the ministry of health prioritize?",
    built: [
      "Built a Power BI dashboard of cases, active cases, deaths and fatality rate by province and island."
    ],
    results: [
      "Cases concentrated in the four most populous Java provinces; Banten, sixth by population, had the highest fatality rate (13.13%)."
    ],
    impact: "",
    stack: ["Power BI"],
    flow: `flowchart LR
  A[Daily province data] --> B[Power Query cleaning]
  B --> C[Measures: cases, deaths, fatality]
  C --> D[Province and island dashboard]
  D --> E[Policy recommendations]`,
    images: [{ src: "https://user-images.githubusercontent.com/74657588/185526388-1a844a2c-04c0-4773-be76-ca9d4f4efc83.jpg", caption: "Dashboard page from the Power BI report" }],
    repo: "https://github.com/ghayaas2995/Power-BI-dashboard-for-Covid-19-trends-Indonesia",
    slots: []
  },
  {
    id: "vietnam-air-pollution-sas",
    title: "Air pollution in Ho Chi Minh City with SAS",
    kind: "academic", org: "Langara College (group project)",
    domains: ["healthcare"], area: "Environmental health",
    tags: ["SAS", "SQL", "Statistics", "Air quality", "Data quality"],
    summary: "PM2.5 trends before and after the COVID-19 lockdown, with a reconstructed air quality index and wellbeing recommendations for residents.",
    problem: "How did PM2.5 change month to month and year to year in Ho Chi Minh City, and what should residents do about it?",
    built: [
      "Fixed out-of-range values and outliers, analysed missing-data patterns and imputed.",
      "Used PROC SQL to compute the missing NowCast concentration and from it the missing AQI values.",
      "Pearson and Spearman correlation of pollutants with AQI."
    ],
    results: [
      "Monthly and yearly PM2.5 patterns around the lockdown, with wellbeing recommendations."
    ],
    impact: "",
    stack: ["SAS", "PROC SQL"],
    flow: `flowchart LR
  A[PM2.5 readings] --> B[Outliers + imputation]
  B --> C[PROC SQL NowCast]
  C --> D[AQI reconstruction]
  D --> E[Trends + correlations]
  E --> F[Resident recommendations]`,
    repo: "https://github.com/ghayaas2995/Vietnam-air-pollution-data-analysis-with-SAS",
    slots: []
  },
  {
    id: "itsm-forecasting",
    title: "IT service management: ticket forecasting and classification",
    kind: "production", org: "Rubixe, client engagement",
    domains: ["other"], area: "Time series",
    tags: ["Time series", "ARIMA", "Classification", "SMOTE", "SQL", "Feature engineering"],
    summary: "Four ML problems on 46,000+ IT incident tickets: forecast volume, flag high-priority tickets, auto-tag tickets and predict change requests.",
    problem: "A mid-size IT company handling 22–25k incident tickets wanted ML to improve ITIL processes beyond what its mature manual processes could.",
    built: [
      "Pulled the data from MySQL, unified missing-value codes, and imputed date-times with time-delta logic.",
      "Engineered features such as first-touch resolution and reopened tickets from ITSM domain research.",
      "Forecast incident volume by category with tuned ARIMA models; built classifiers for priority, auto-tagging and change requests with SMOTE for imbalance."
    ],
    results: [
      "Two-year incident volume forecasts by category to support resource planning."
    ],
    impact: "",
    stack: ["Python", "MySQL", "statsmodels", "scikit-learn", "imbalanced-learn"],
    flow: `flowchart LR
  A[(MySQL tickets)] --> B[Clean + impute dates]
  B --> C[Feature engineering]
  C --> D[ARIMA volume forecast]
  C --> E[Priority classifier]
  C --> F[Auto-tagging classifier]
  C --> G[Change-request classifier]`,
    images: [{ src: "https://user-images.githubusercontent.com/74657588/185484696-59e0537f-2cac-4e32-b719-66827c8c7b0f.png", caption: "From the project README" }],
    repo: "https://github.com/ghayaas2995/IT-Service-Management-with-ARIMA-time-series-forecasting",
    slots: []
  },
  {
    id: "hotel-revenue-sql-powerbi",
    title: "Hotel revenue analysis with SQL and Power BI",
    kind: "academic", org: "Self-directed",
    domains: ["other"], area: "BI and SQL",
    tags: ["SQL", "Power BI", "Dashboards", "Revenue analytics"],
    summary: "Answered three business questions on hotel revenue growth, parking demand and seasonality in average daily rate.",
    problem: "Is revenue growing year on year for both hotel types, does the hotel need more parking, and how does the average daily rate move with the season?",
    built: [
      "Combined the yearly booking tables in SQL and derived a revenue column from average daily rate and nights stayed.",
      "Built a Power BI dashboard on revenue, ADR, parking and seasonality."
    ],
    results: [
      "Revenue trended up year on year; existing parking was sufficient for guest cars."
    ],
    impact: "",
    stack: ["SQL Server", "Power BI"],
    flow: `flowchart LR
  A[Yearly booking tables] --> B[SQL union + joins]
  B --> C[Power BI model]
  C --> D[Revenue, ADR, parking views]`,
    images: [{ src: "https://user-images.githubusercontent.com/74657588/185527398-e7f8bb48-fa51-45d6-bfed-34cee49d0ffe.png", caption: "Hotel revenue dashboard" }],
    repo: "https://github.com/ghayaas2995/Hotel-revenue-analysis-with-SQL-and-Power-BI",
    slots: []
  },
  {
    id: "apsc-employee-census",
    title: "Australian Public Service employee census: statistical analysis",
    kind: "academic", org: "Langara College",
    domains: ["other"], area: "Statistics",
    tags: ["Statistics", "Non-parametric tests", "Factor analysis", "Survey analytics", "People analytics"],
    summary: "Compared two census years and identified the leadership style linked to employees who strive for innovation.",
    problem: "What drives employee satisfaction, pressure and wellbeing across the Australian Public Service, and which leadership styles support creativity?",
    built: [
      "Mann-Whitney, Kruskal-Wallis, ANOVA and post-hoc tests on Likert-scale responses by gender, agency size and other factors.",
      "Exploratory factor analysis and correspondence analysis to identify leadership styles."
    ],
    results: [
      "Identified coaching, transformation and consideration leadership styles; coaching was the style found to significantly affect employees who strive for creativity and innovation."
    ],
    impact: "",
    stack: ["Python", "R"],
    flow: `flowchart LR
  A[Two census years] --> B[Sampling + cleaning]
  B --> C[Non-parametric tests]
  B --> D[Factor + correspondence analysis]
  C --> E[Group differences]
  D --> F[Leadership styles]`,
    repo: "https://github.com/ghayaas2995/Analysis-of-the-APSC-Employee-Census",
    slots: []
  },
  {
    id: "world-bank-clustering",
    title: "Clustering countries on World Bank economic data",
    kind: "academic", org: "Langara College",
    domains: ["other"], area: "Clustering",
    tags: ["Clustering", "Unsupervised learning", "R", "K-means", "Hierarchical clustering"],
    summary: "Grouped countries to support World Bank decisions, comparing PAM, k-means and hierarchical clustering on silhouette and Calinski-Harabasz scores.",
    problem: "Which countries share economic characteristics, and which clustering method gives reliable groups?",
    built: [
      "Ran PAM (k-medoids), k-means and agglomerative clustering with single, complete, average and Ward linkage on scaled data, for k from 2 to 10."
    ],
    results: [
      "Best structure at k = 2 (silhouette about 0.37, Calinski-Harabasz about 105–107)."
    ],
    impact: "",
    stack: ["R", "cluster"],
    flow: `flowchart LR
  A[Country indicators] --> B[Scale]
  B --> C[PAM]
  B --> D[K-means]
  B --> E[Hierarchical, 4 linkages]
  C --> F[Silhouette + CH scores]
  D --> F
  E --> F
  F --> G[Country groups]`,
    repo: "https://github.com/ghayaas2995/Cluster-analysis-on-world-bank-economic-data",
    slots: []
  },
  {
    id: "stock-dcf-valuation",
    title: "Fundamental analysis of stocks with a DCF model",
    kind: "academic", org: "Self-directed",
    domains: ["other"], area: "Finance",
    tags: ["Finance", "DCF", "WACC", "Technical indicators", "APIs"],
    summary: "A dynamic discounted cash flow model that forecasts five years of statements and signals buy or sell against the current price.",
    problem: "Is a stock under- or over-valued today, based on its fundamentals?",
    built: [
      "Pulled financial statements from an API and forecast revenue, net income and balance sheet items as a percentage of revenue.",
      "Calculated WACC as the discount rate and valued free cash flows; added RSI, EMA and Fibonacci indicators."
    ],
    results: [],
    impact: "",
    stack: ["Python", "pandas"],
    flow: `flowchart LR
  A[Statements via API] --> B[Percent-of-revenue forecast]
  B --> C[Free cash flow]
  D[WACC] --> E[Discounted value]
  C --> E
  E --> F[Buy or sell signal]`,
    repo: "https://github.com/ghayaas2995/Fundamental-analysis-of-stocks",
    slots: []
  },
  {
    id: "bank-marketing-classification",
    title: "Term deposit prediction for a Portuguese bank",
    kind: "academic", org: "Self-directed",
    domains: ["other"], area: "Classification",
    tags: ["Classification", "Pipelines", "Model comparison", "Marketing analytics"],
    summary: "Predicted which customers subscribe to a term deposit after a phone campaign, comparing several classifiers in one pipeline.",
    problem: "Which customers will respond to a direct marketing campaign? (Bank marketing campaign data, 45,000+ rows in the full set.)",
    built: [
      "Cleaned, imputed and encoded the data, and built a pipeline to evaluate several classifiers side by side."
    ],
    results: [],
    impact: "",
    stack: ["Python", "scikit-learn"],
    flow: `flowchart LR
  A[Campaign data] --> B[Clean + encode]
  B --> C[Model pipeline]
  C --> D[Compare classifiers]
  D --> E[Best model]`,
    images: [{ src: "https://user-images.githubusercontent.com/74657588/185492621-490ffd7c-f689-40c7-a937-7d28448bf2bd.png", caption: "Model comparison from the project README" }],
    repo: "https://github.com/ghayaas2995/portuguese-bank-marketing",
    slots: []
  },
  {
    id: "house-price-regression",
    title: "House price prediction with regularized regression and XGBoost",
    kind: "academic", org: "Kaggle dataset",
    domains: ["other"], area: "Regression",
    tags: ["Regression", "XGBoost", "Lasso", "Feature selection", "Hyperparameter tuning"],
    summary: "Predicted Ames house sale prices; Lasso-based feature selection and a tuned XGBoost regressor reached R² of 0.89.",
    problem: "Predict the sale price of each house in the Ames housing test set.",
    built: [
      "EDA, imputation and feature scaling; Lasso to drop weak features.",
      "Compared regularized regressions and tuned XGBRegressor with RandomizedSearchCV."
    ],
    results: ["R² of 0.89, evaluated with RMSE, R² and adjusted R²."],
    impact: "",
    stack: ["Python", "scikit-learn", "XGBoost"],
    flow: `flowchart LR
  A[Ames data] --> B[EDA + impute + scale]
  B --> C[Lasso feature selection]
  C --> D[XGBoost + random search]
  D --> E[R² 0.89]`,
    repo: "https://github.com/ghayaas2995/house-price-advanced-regression",
    slots: []
  },
  {
    id: "ipl-score-prediction",
    title: "IPL first-innings score prediction",
    kind: "academic", org: "Kaggle dataset",
    domains: ["other"], area: "Regression",
    tags: ["Regression", "Ridge", "Time-based split", "Sports analytics"],
    summary: "Ridge regression on 76,000 ball-by-ball records, with a time-based split to avoid leakage; MAE of about 12 runs.",
    problem: "Predict a team's first-innings total from the state of the match.",
    built: [
      "Removed redundant identifiers and retired teams, one-hot encoded teams.",
      "Trained on one season and tested on the next rather than a random split; tuned alpha with GridSearchCV."
    ],
    results: ["MAE 12.1 runs, RMSE 15.8 runs on the held-out season."],
    impact: "",
    stack: ["Python", "scikit-learn"],
    flow: `flowchart LR
  A[Ball-by-ball data] --> B[Drop ids + encode]
  B --> C[Train one season, test the next]
  C --> D[Ridge + grid search]
  D --> E[MAE 12.1 runs]`,
    repo: "https://github.com/ghayaas2995/IPL-cricket-score-prediction",
    slots: []
  },
  {
    id: "movie-recommender",
    title: "Content-based movie recommender with review sentiment",
    kind: "academic", org: "Self-directed",
    domains: ["other"], area: "NLP and recommenders",
    tags: ["Recommender systems", "NLP", "Sentiment analysis", "Web scraping", "APIs"],
    summary: "Recommends movies similar to one a user likes and analyses the sentiment of its reviews, with newer releases scraped from the web.",
    problem: "Recommend similar movies and summarize what reviewers felt about a chosen one.",
    built: [
      "Combined Kaggle movie data with newer releases scraped from Wikipedia (BeautifulSoup, AutoScraper) and the TMDB API.",
      "Text cleaning pipelines for title, genre, runtime, rating and poster; content-based similarity and a review sentiment model."
    ],
    results: [],
    impact: "",
    stack: ["Python", "BeautifulSoup", "TMDB API", "scikit-learn"],
    flow: `flowchart LR
  A[Kaggle + Wikipedia + TMDB] --> B[Scrape + clean]
  B --> C[Content features]
  C --> D[Similar movies]
  E[User reviews] --> F[Sentiment model]`,
    repo: "https://github.com/ghayaas2995/Movie-recommendation-system",
    slots: []
  }
];
