import "./index.css";

const projects = [
  {
    number: "01",
    title: "AI Workflow Automation",
    description:
      "An intelligent automation system that reduces repetitive tasks and improves day-to-day productivity.",
    tags: ["AI", "Automation", "React"],
  },
  {
    number: "02",
    title: "Smart Business Dashboard",
    description:
      "A modern dashboard for visualizing business data, tracking performance, and supporting better decisions.",
    tags: ["Dashboard", "UI/UX", "JavaScript"],
  },
  {
    number: "03",
    title: "Customer Support Assistant",
    description:
      "A conversational assistant designed to provide fast, useful, and personalized customer support.",
    tags: ["Chatbot", "API", "AI"],
  },
];

const skills = [
  "React",
  "JavaScript",
  "Python",
  "AI Integration",
  "Automation",
  "REST APIs",
  "UI/UX Design",
  "Git & GitHub",
];

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        Kato Yuji
      </a>

      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
      </nav>

      <div className="nav-actions">
        <a href="mailto:kyuji1901@gmail.com" className="talk-link">
          Let&apos;s talk
        </a>

        <a
          href="/Kato-Yuji-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-link"
        >
          View Resume <span>↗</span>
        </a>
      </div>
    </header>
  );
}

function App() {
  return (
    <div className="site-shell">
      <Navbar />

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              AI Automation Developer <span>●</span> Available for work
            </p>

            <h1>
              Building digital
              <em> experiences</em> that
              <span> make an impact.</span>
            </h1>

            <p className="hero-description">
              I create thoughtful digital products, intelligent automation
              systems, and modern interfaces that turn complex ideas into
              simple experiences.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore my work <span>↗</span>
              </a>

              <a href="#about" className="text-button">
                More about me <span>↓</span>
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Decorative graphic">
            <div className="visual-card">
              <span className="visual-dot" />
              <p>Ideas into</p>
              <strong>impact</strong>
              <div className="visual-line" />
              <small>Design · Build · Improve</small>
            </div>
          </div>

          <div className="scroll-label">Scroll to explore ↓</div>
        </section>

       <section className="about section reveal" id="about">
          <div className="section-heading">
            <p className="section-number">01 / About</p>

            <h2>A curious mind with a passion for useful technology.</h2>
          </div>

          <div className="about-content">
            <div className="about-photo-wrapper">
              <div className="about-photo-frame">
                <img
                  src="/formal-picture.jpg"
                  alt="Formal portrait of Kato Yuji"
                  className="about-photo"
                />
              </div>

              <p className="about-photo-caption">
                AI Engineer · Developer · Builder
              </p>
            </div>

            <div className="about-text">
              <p className="large-copy">
                I am Kato Yuji, a developer focused on building practical digital
                experiences with modern technology and artificial intelligence.
              </p>

              <p>
                My work combines clean design, thoughtful engineering, and automation.
                I enjoy transforming complicated workflows into reliable, easy-to-use
                products.
              </p>

              <a href="mailto:kyuji1901@gmail.com" className="underlined-link">
                Let&apos;s work together <span>↗</span>
              </a>
            </div>
          </div>
        </section>
        <section className="experience section reveal" id="experience">
          <div className="experience-heading">
            <div>
              <p className="section-number">02 / Experience</p>

              <h2>
                8 years of engineering
                <span>production-grade intelligence.</span>
              </h2>
            </div>

            <p className="experience-lead">
              From backend systems to enterprise AI platforms, I build reliable,
              scalable products that connect research with measurable business impact.
            </p>
          </div>

          <div className="experience-summary-grid">
            <div className="experience-summary-card">
              <strong>8+</strong>
              <span>Years in software engineering</span>
            </div>

            <div className="experience-summary-card">
              <strong>7+</strong>
              <span>Years focused on AI and ML</span>
            </div>

            <div className="experience-summary-card">
              <strong>25%</strong>
              <span>Operational cost reduction</span>
            </div>

            <div className="experience-summary-card">
              <strong>200ms</strong>
              <span>Reduced LLM p95 latency</span>
            </div>
          </div>

          <div className="experience-list">
            <article className="experience-item experience-item-featured">
              <div className="experience-meta">
                <span className="experience-number">01</span>
                <span className="experience-date">Oct 2022 — Present</span>
              </div>

              <div className="experience-content">
                <div className="experience-role-header">
                  <div>
                    <h3>Senior AI Engineer</h3>
                    <p className="experience-company">
                      Lightblue Inc. <span>·</span> Tokyo, Japan
                    </p>
                  </div>

                  <span className="experience-current">Current role</span>
                </div>

                <p className="experience-description">
                  Leading the architecture and delivery of enterprise-grade Generative
                  AI systems, agentic platforms, retrieval pipelines, LLM inference
                  infrastructure, and production MLOps capabilities.
                </p>

                <div className="experience-impact-grid">
                  <div className="impact-item">
                    <strong>40%</strong>
                    <span>higher task-completion rates</span>
                  </div>

                  <div className="impact-item">
                    <strong>27%</strong>
                    <span>improvement in search relevance</span>
                  </div>

                  <div className="impact-item">
                    <strong>54%</strong>
                    <span>lower average query latency</span>
                  </div>

                  <div className="impact-item">
                    <strong>5d → 1d</strong>
                    <span>faster deployment cycles</span>
                  </div>
                </div>

                <div className="experience-highlights">
                  <div>
                    <h4>Selected contributions</h4>

                    <ul>
                      <li>
                        Architected an enterprise LLM orchestration platform with
                        AutoGen and CrewAI, using hierarchical planning and
                        tool-augmented reasoning.
                      </li>

                      <li>
                        Led the design of a Generative AI platform using Azure AI
                        Foundry, Azure OpenAI, and Kubernetes.
                      </li>

                      <li>
                        Built a hybrid search platform combining Qdrant, pgvector,
                        Elasticsearch, dense embeddings, keyword retrieval, and
                        cross-encoder reranking.
                      </li>

                      <li>
                        Optimized LLM inference with KV caching and continuous
                        batching, reducing p95 latency from 800ms to 200ms.
                      </li>

                      <li>
                        Created structured-output extraction using the OpenAI
                        Responses API, function calling, constrained decoding, and
                        Pydantic, reaching 92% accuracy.
                      </li>

                      <li>
                        Established MLOps workflows with Langfuse and MLflow,
                        including automated A/B testing and blue-green deployments.
                      </li>
                    </ul>
                  </div>

                  <div className="experience-stack-column">
                    <h4>Technology focus</h4>

                    <div className="experience-tags">
                      <span>LLM Platforms</span>
                      <span>Agentic AI</span>
                      <span>RAG</span>
                      <span>Azure OpenAI</span>
                      <span>Kubernetes</span>
                      <span>Qdrant</span>
                      <span>pgvector</span>
                      <span>MLflow</span>
                      <span>Langfuse</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="experience-item">
              <div className="experience-meta">
                <span className="experience-number">02</span>
                <span className="experience-date">Jun 2020 — Sep 2022</span>
              </div>

              <div className="experience-content">
                <div className="experience-role-header">
                  <div>
                    <h3>AI/ML Engineer</h3>
                    <p className="experience-company">
                      Aicadium <span>·</span> Singapore, Singapore
                    </p>
                  </div>
                </div>

                <p className="experience-description">
                  Developed financial machine-learning products, model-serving APIs,
                  monitoring systems, and automated ML workflows for production
                  environments.
                </p>

                <div className="experience-highlights experience-highlights-compact">
                  <div>
                    <h4>Selected contributions</h4>

                    <ul>
                      <li>
                        Implemented a financial-news sentiment-analysis system using
                        LSTM networks and word embeddings, achieving 88% accuracy.
                      </li>

                      <li>
                        Designed Spark and pandas feature-engineering pipelines that
                        reduced financial data-preparation time by 30%.
                      </li>

                      <li>
                        Built model monitoring with Prometheus, Grafana, and drift
                        detection, improving model reliability by 25%.
                      </li>

                      <li>
                        Developed Flask-RESTful model-serving APIs with Redis caching,
                        achieving sub-100ms inference latency across 100,000+ daily
                        requests.
                      </li>

                      <li>
                        Automated experiments and deployments with MLflow and Jenkins,
                        reducing model-deployment time by 50%.
                      </li>
                    </ul>
                  </div>

                  <div className="experience-stack-column">
                    <h4>Technology focus</h4>

                    <div className="experience-tags">
                      <span>Python</span>
                      <span>LSTM</span>
                      <span>Apache Spark</span>
                      <span>MLflow</span>
                      <span>Jenkins</span>
                      <span>Prometheus</span>
                      <span>Grafana</span>
                      <span>Redis</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="experience-item">
              <div className="experience-meta">
                <span className="experience-number">03</span>
                <span className="experience-date">Jun 2019 — May 2020</span>
              </div>

              <div className="experience-content">
                <div className="experience-role-header">
                  <div>
                    <h3>Machine Learning Engineer</h3>
                    <p className="experience-company">
                      Rinna <span>·</span> Tokyo, Japan
                    </p>
                  </div>
                </div>

                <p className="experience-description">
                  Built fraud-detection, NLP, analytics, and distributed machine
                  learning systems for high-volume production environments.
                </p>

                <div className="experience-highlights experience-highlights-compact">
                  <div>
                    <h4>Selected contributions</h4>

                    <ul>
                      <li>
                        Developed a real-time fraud-detection system processing more
                        than one million transactions per day.
                      </li>

                      <li>
                        Built a BERT and spaCy NLP pipeline for financial-document
                        analysis, improving information-extraction accuracy by 85%.
                      </li>

                      <li>
                        Developed distributed ML infrastructure with Kubernetes and
                        Docker, reducing training time by 40%.
                      </li>

                      <li>
                        Created an internal FastAPI analytics tool supporting more than
                        100,000 requests per minute.
                      </li>
                    </ul>
                  </div>

                  <div className="experience-stack-column">
                    <h4>Technology focus</h4>

                    <div className="experience-tags">
                      <span>TensorFlow</span>
                      <span>scikit-learn</span>
                      <span>BERT</span>
                      <span>spaCy</span>
                      <span>FastAPI</span>
                      <span>Docker</span>
                      <span>Kubernetes</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="experience-item">
              <div className="experience-meta">
                <span className="experience-number">04</span>
                <span className="experience-date">Jun 2018 — May 2019</span>
              </div>

              <div className="experience-content">
                <div className="experience-role-header">
                  <div>
                    <h3>Backend Developer</h3>
                    <p className="experience-company">
                      Telexistence <span>·</span> Tokyo, Japan
                    </p>
                  </div>
                </div>

                <p className="experience-description">
                  Developed backend services and APIs for a healthcare platform used by
                  doctors and nurses across high-volume clinical workflows.
                </p>

                <div className="experience-highlights experience-highlights-compact">
                  <div>
                    <h4>Selected contributions</h4>

                    <ul>
                      <li>
                        Built healthcare backend services using Firebase, Python,
                        Django, and PostgreSQL, processing more than 100,000 patient
                        records daily.
                      </li>

                      <li>
                        Developed RESTful APIs with NestJS and Django, reducing
                        data-retrieval time from 2.5 seconds to 1.2 seconds.
                      </li>

                      <li>
                        Implemented full-text search with Elasticsearch and PostgreSQL,
                        reducing response time from 1.8 seconds to 0.4 seconds.
                      </li>

                      <li>
                        Collaborated with frontend developers to build APIs used by
                        more than 1,500 doctors and nurses.
                      </li>
                    </ul>
                  </div>

                  <div className="experience-stack-column">
                    <h4>Technology focus</h4>

                    <div className="experience-tags">
                      <span>Python</span>
                      <span>Django</span>
                      <span>NestJS</span>
                      <span>PostgreSQL</span>
                      <span>Firebase</span>
                      <span>Elasticsearch</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="experience-footer">
            <p>
              Research, architecture, implementation, and production delivery.
            </p>

            <a href="mailto:kyuji1901@gmail.com">
              Discuss a project <span>↗</span>
            </a>
          </div>
        </section>
        <section className="education section reveal" id="education">
          <div className="education-heading">
            <div>
              <p className="section-number">03 / Education</p>

              <h2>
                A foundation in
                <span>information and technology.</span>
              </h2>
            </div>

            <p className="education-intro">
              Academic training that established the technical foundation for my work
              across software engineering, machine learning, and artificial
              intelligence.
            </p>
          </div>

          <div className="education-layout reveal">
            <div className="education-university-card">
              <div className="education-card-top">
                <span className="education-location">Tokyo, Japan</span>
              </div>

               <div className="education-university-mark">
                <img
                  src="/meiji-university-logo.png"
                  alt="Meiji University logo"
                />
              </div>
              <div className="education-university-info">
                <p className="education-label">University</p>
                <h3>Meiji University</h3>
                <p>
                  A continued academic path in Information and Communication, from
                  undergraduate study through graduate-level specialization.
                </p>
              </div>

              <div className="education-card-footer">
                <span>2012 — 2018</span>
                <span>Two degrees</span>
              </div>
            </div>

            <div className="education-degrees">
              <article className="degree-item">
                <div className="degree-year">
                  <span>2012</span>
                  <i></i>
                  <span>2016</span>
                </div>

                <div className="degree-content">
                  <p className="education-label">Undergraduate degree</p>
                  <h3>Bachelor of Information and Communication</h3>

                  <p>
                    Developed a broad foundation in information technology,
                    communication systems, software development, and analytical
                    problem-solving.
                  </p>

                  <div className="degree-tags">
                    <span>Information Technology</span>
                    <span>Communication</span>
                    <span>Software Foundations</span>
                  </div>
                </div>
              </article>

              <article className="degree-item degree-item-highlighted">
                <div className="degree-year">
                  <span>2016</span>
                  <i></i>
                  <span>2018</span>
                </div>

                <div className="degree-content">
                  <p className="education-label">Graduate degree</p>
                  <h3>Master of Information and Communication</h3>

                  <p>
                    Advanced academic study in information and communication,
                    supporting the research-oriented approach behind my work in
                    machine learning and artificial intelligence.
                  </p>

                  <div className="degree-tags">
                    <span>Advanced Study</span>
                    <span>Research</span>
                    <span>Information Systems</span>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <div className="education-footer">
            <p>
              Academic foundation → engineering practice → production AI systems.
            </p>

            <a href="#experience">
              View experience <span>↓</span>
            </a>
          </div>
        </section>
       <section class="projects section reveal" id="projects">
          <div class="projects-heading reveal">
            <div>
              <p class="section-number">04 / Selected Projects</p>

              <h2>
                Building systems that
                <span>move intelligence forward.</span>
              </h2>
            </div>

            <p class="projects-intro">
              Production-focused work across generative AI, agentic systems,
              enterprise search, machine learning, and scalable backend infrastructure.
            </p>
          </div>

          <div class="projects-grid">
            
            <article class="project-card project-card-featured reveal">
              <div class="project-card-top">
                <span class="project-number">01</span>
                <span class="project-category">Generative AI / Agents</span>
              </div>

              <div class="project-visual project-visual-agents">
                <div class="agent-node agent-node-main">LLM</div>
                <div class="agent-node agent-node-one">Plan</div>
                <div class="agent-node agent-node-two">Tools</div>
                <div class="agent-node agent-node-three">Act</div>
                <div class="agent-line agent-line-one"></div>
                <div class="agent-line agent-line-two"></div>
                <div class="agent-line agent-line-three"></div>
              </div>

              <div class="project-content">
                <p class="project-label">Enterprise AI Platform</p>

                <h3>LLM Orchestration &amp; Agentic Workflow Platform</h3>

                <p>
                  Architected an enterprise orchestration platform using AutoGen and
                  CrewAI, with hierarchical planning, tool-augmented reasoning, and
                  reusable components for production AI workflows.
                </p>

                <div class="project-results">
                  <div>
                    <strong>25%</strong>
                    <span>lower operational cost</span>
                  </div>

                  <div>
                    <strong>40%</strong>
                    <span>higher task completion</span>
                  </div>
                </div>

                <div class="project-tags">
                  <span>AutoGen</span>
                  <span>CrewAI</span>
                  <span>Azure OpenAI</span>
                  <span>Kubernetes</span>
                </div>
              </div>
            </article>

            <article class="project-card reveal">
              <div class="project-card-top">
                <span class="project-number">02</span>
                <span class="project-category">Search / RAG</span>
              </div>

              <div class="project-visual project-visual-search">
                <div class="search-layer search-layer-keyword">Keyword</div>
                <div class="search-layer search-layer-vector">Vector</div>
                <div class="search-layer search-layer-rerank">Rerank</div>
                <div class="search-result">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div class="project-content">
                <p class="project-label">Enterprise Search</p>

                <h3>Hybrid Retrieval &amp; Reranking Platform</h3>

                <p>
                  Implemented a hybrid search system combining dense embeddings,
                  keyword retrieval, vector databases, Elasticsearch, and
                  cross-encoder reranking for enterprise applications.
                </p>

                <div class="project-results">
                  <div>
                    <strong>27%</strong>
                    <span>better search relevance</span>
                  </div>

                  <div>
                    <strong>54%</strong>
                    <span>lower query latency</span>
                  </div>
                </div>

                <div class="project-tags">
                  <span>Qdrant</span>
                  <span>pgvector</span>
                  <span>Elasticsearch</span>
                  <span>Embeddings</span>
                </div>
              </div>
            </article>

            <article class="project-card reveal">
              <div class="project-card-top">
                <span class="project-number">03</span>
                <span class="project-category">Inference / MLOps</span>
              </div>

              <div class="project-visual project-visual-inference">
                <div class="latency-before">
                  <span>Before</span>
                  <strong>800ms</strong>
                </div>

                <div class="latency-arrow">→</div>

                <div class="latency-after">
                  <span>After</span>
                  <strong>200ms</strong>
                </div>

                <div class="inference-bar">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>

              <div class="project-content">
                <p class="project-label">LLM Infrastructure</p>

                <h3>High-Performance LLM Inference Pipeline</h3>

                <p>
                  Optimized production LLM serving with KV caching and continuous
                  batching, then deployed the inference stack through Docker and
                  Kubernetes.
                </p>

                <div class="project-results">
                  <div>
                    <strong>75%</strong>
                    <span>lower p95 latency</span>
                  </div>

                  <div>
                    <strong>200ms</strong>
                    <span>optimized p95 response</span>
                  </div>
                </div>

                <div class="project-tags">
                  <span>LLM Inference</span>
                  <span>KV Cache</span>
                  <span>Docker</span>
                  <span>Kubernetes</span>
                </div>
              </div>
            </article>

            <article class="project-card reveal">
              <div class="project-card-top">
                <span class="project-number">04</span>
                <span class="project-category">Machine Learning</span>
              </div>

              <div class="project-visual project-visual-fraud">
                <div class="fraud-ring fraud-ring-outer"></div>
                <div class="fraud-ring fraud-ring-inner"></div>
                <div class="fraud-center">RISK</div>
                <div class="fraud-point fraud-point-one"></div>
                <div class="fraud-point fraud-point-two"></div>
                <div class="fraud-point fraud-point-three"></div>
              </div>

              <div class="project-content">
                <p class="project-label">Financial Machine Learning</p>

                <h3>Real-Time Fraud Detection System</h3>

                <p>
                  Developed a transaction-risk assessment platform using TensorFlow,
                  scikit-learn, and gradient-boosting models to process more than one
                  million transactions per day.
                </p>

                <div class="project-results">
                  <div>
                    <strong>1M+</strong>
                    <span>transactions per day</span>
                  </div>

                  <div>
                    <strong>92%</strong>
                    <span>risk-assessment accuracy</span>
                  </div>
                </div>

                <div class="project-tags">
                  <span>TensorFlow</span>
                  <span>scikit-learn</span>
                  <span>Gradient Boosting</span>
                  <span>Real-Time ML</span>
                </div>
              </div>
            </article>

            <article class="project-card reveal">
              <div class="project-card-top">
                <span class="project-number">05</span>
                <span class="project-category">NLP / Information Extraction</span>
              </div>

              <div class="project-visual project-visual-nlp">
                <div class="document-line document-line-one"></div>
                <div class="document-line document-line-two"></div>
                <div class="document-line document-line-three"></div>
                <div class="entity entity-person">ENTITY</div>
                <div class="entity entity-label">NLP</div>
              </div>

              <div class="project-content">
                <p class="project-label">Financial Document Intelligence</p>

                <h3>BERT-Based Document Analysis Pipeline</h3>

                <p>
                  Built an NLP pipeline using BERT and spaCy for financial-document
                  analysis, including custom named-entity recognition for structured
                  information extraction.
                </p>

                <div class="project-results">
                  <div>
                    <strong>85%</strong>
                    <span>improved extraction accuracy</span>
                  </div>

                  <div>
                    <strong>BERT</strong>
                    <span>document understanding model</span>
                  </div>
                </div>

                <div class="project-tags">
                  <span>BERT</span>
                  <span>spaCy</span>
                  <span>NER</span>
                  <span>NLP</span>
                </div>
              </div>
            </article>

            <article class="project-card reveal">
              <div class="project-card-top">
                <span class="project-number">06</span>
                <span class="project-category">Backend / Healthcare</span>
              </div>

              <div class="project-visual project-visual-healthcare">
                <div class="healthcare-grid"></div>
                <div class="healthcare-card">
                  <span>Healthcare API</span>
                  <strong>99.9%</strong>
                  <small>uptime</small>
                </div>
              </div>

              <div class="project-content">
                <p class="project-label">Healthcare Platform</p>

                <h3>Scalable Healthcare Backend Services</h3>

                <p>
                  Built backend services and RESTful APIs for a healthcare platform
                  supporting more than 1,500 doctors and nurses while processing over
                  100,000 patient records daily.
                </p>

                <div class="project-results">
                  <div>
                    <strong>100K+</strong>
                    <span>records processed daily</span>
                  </div>

                  <div>
                    <strong>99.9%</strong>
                    <span>platform uptime</span>
                  </div>
                </div>

                <div class="project-tags">
                  <span>Python</span>
                  <span>Django</span>
                  <span>PostgreSQL</span>
                  <span>Elasticsearch</span>
                </div>
              </div>
            </article>
          </div>

          <div class="projects-footer">
            <p>
              From research prototypes to reliable production systems.
            </p>

            <a href="#experience">
              Explore experience <span>↓</span>
            </a>
          </div>
        </section>
       <section className="skills section reveal" id="skills">
          <div className="skills-intro">
            <div>
              <p className="section-number">05 / Skills</p>

              <h2>
                Skills that turn
                <span> ideas into reality.</span>
              </h2>
            </div>

            <p className="skills-description">
              I combine development, design, automation, and AI tools to create
              reliable digital products with a strong user experience.
            </p>
          </div>

          <div className="skills-layout">
            <div className="skills-featured">
              <div className="skills-featured-top">
                <span className="skills-icon">✦</span>
                <span className="skills-label">Core strength</span>
              </div>

              <h3>Building smart digital experiences.</h3>

              <p>
                From the first idea to the final product, I focus on creating
                interfaces and systems that are useful, scalable, and easy to use.
              </p>

              <div className="skills-featured-line">
                <span />
              </div>

              <div className="skills-featured-footer">
                <span>Design</span>
                <span>Development</span>
                <span>Automation</span>
              </div>
            </div>

            <div className="skills-category-grid">
              <article className="skill-category">
                <div className="skill-category-heading">
                  <span>01</span>
                  <h3>Development</h3>
                </div>

                <div className="skill-pills">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>HTML & CSS</span>
                  <span>Python</span>
                  <span>REST APIs</span>
                </div>
              </article>

              <article className="skill-category">
                <div className="skill-category-heading">
                  <span>02</span>
                  <h3>AI & Automation</h3>
                </div>

                <div className="skill-pills">
                  <span>AI Integration</span>
                  <span>Prompt Design</span>
                  <span>Workflow Automation</span>
                  <span>Chatbots</span>
                  <span>API Integration</span>
                </div>
              </article>

              <article className="skill-category">
                <div className="skill-category-heading">
                  <span>03</span>
                  <h3>Design</h3>
                </div>

                <div className="skill-pills">
                  <span>UI/UX Design</span>
                  <span>Responsive Design</span>
                  <span>Wireframing</span>
                  <span>Prototyping</span>
                  <span>Design Systems</span>
                </div>
              </article>

              <article className="skill-category">
                <div className="skill-category-heading">
                  <span>04</span>
                  <h3>Tools</h3>
                </div>

                <div className="skill-pills">
                  <span>Git & GitHub</span>
                  <span>VS Code</span>
                  <span>Figma</span>
                  <span>Vite</span>
                  <span>Netlify</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact section reveal" id="contact">
          <p className="section-number">06 / Contact</p>
          <h2>
            Have an idea?
            <br />
            <em>Let&apos;s make it real.</em>
          </h2>

          <a href="mailto:kyuji1901@gmail.com" className="contact-email">
            kyuji1901@gmail.com <span>↗</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Kato Yuji</span>
        <span>Designed & built with intention.</span>
      </footer>
    </div>
  );
}

export default App;