const experience = [
  {
    company: "Lightblue Inc.",
    role: "Senior AI Engineer",
    location: "Tokyo, Japan",
    period: "October 2022 – Present",
    summary:
      "Leading the architecture and deployment of enterprise Generative AI platforms, LLM agents, hybrid search systems, structured extraction pipelines, and LLMOps infrastructure.",
    achievements: [
      "Architected an LLM orchestration platform with hierarchical planning and tool-augmented reasoning, reducing operational costs by 25% and improving task completion by 40%.",
      "Built a hybrid enterprise search platform using vector search, keyword retrieval, and cross-encoder reranking, improving relevance by 27% and reducing latency by 54%.",
      "Optimized LLM inference with KV caching and continuous batching, reducing p95 latency from 800ms to 200ms.",
      "Built structured-output extraction pipelines achieving 92% accuracy and reducing processing time by 65%."
    ],
    technologies: [
      "Azure OpenAI",
      "AutoGen",
      "CrewAI",
      "Kubernetes",
      "Qdrant",
      "pgvector",
      "Elasticsearch",
      "MLflow"
    ]
  },
  {
    company: "Aicadium",
    role: "AI/ML Engineer",
    location: "Singapore, Singapore",
    period: "June 2020 – September 2022",
    summary:
      "Developed financial machine-learning systems, model-serving APIs, monitoring infrastructure, and reproducible ML workflows.",
    achievements: [
      "Built a financial-news sentiment-analysis system using LSTM networks and word embeddings.",
      "Designed Spark and pandas feature-engineering pipelines for financial time-series data.",
      "Developed model-monitoring infrastructure with drift detection using Prometheus and Grafana.",
      "Created secure model-serving APIs supporting more than 100,000 requests per day."
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Apache Spark",
      "MLflow",
      "Jenkins",
      "Prometheus",
      "Grafana"
    ]
  },
  {
    company: "Rinna",
    role: "Machine Learning Engineer",
    location: "Tokyo, Japan",
    period: "June 2019 – May 2020",
    summary:
      "Worked on fraud detection, NLP, distributed ML infrastructure, and high-throughput internal analytics systems.",
    achievements: [
      "Developed a real-time fraud-detection system processing more than one million transactions per day.",
      "Built a BERT and spaCy NLP pipeline for financial-document analysis.",
      "Developed distributed training infrastructure using Kubernetes and Docker.",
      "Built a FastAPI analytics service for high-volume internal data access."
    ],
    technologies: [
      "BERT",
      "spaCy",
      "TensorFlow",
      "scikit-learn",
      "Kubernetes",
      "Docker",
      "FastAPI"
    ]
  },
  {
    company: "Telexistence",
    role: "Backend Developer",
    location: "Tokyo, Japan",
    period: "June 2018 – May 2019",
    summary:
      "Developed backend services and search functionality for healthcare applications used by medical professionals.",
    achievements: [
      "Built healthcare backend services using Python, Django, Firebase, and PostgreSQL.",
      "Developed RESTful APIs with NestJS and Django.",
      "Implemented full-text search using Elasticsearch and PostgreSQL.",
      "Supported applications used by more than 1,500 doctors and nurses."
    ],
    technologies: [
      "Python",
      "Django",
      "NestJS",
      "PostgreSQL",
      "Firebase",
      "Elasticsearch"
    ]
  }
];

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-heading">
        <p className="eyebrow">Career journey</p>
        <h2>Experience built around impact.</h2>
        <p>
          From backend engineering and financial ML to enterprise Generative AI,
          I build systems that connect intelligent models with reliable software.
        </p>
      </div>

      <div className="timeline">
        {experience.map((item) => (
          <article className="experience-card reveal-item" key={item.company}>
            <div className="experience-meta">
              <span>{item.period}</span>
              <span>{item.location}</span>
            </div>

            <div className="experience-content">
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p className="experience-summary">{item.summary}</p>

              <ul>
                {item.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>

              <div className="tag-list">
                {item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;