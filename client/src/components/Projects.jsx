const projects = [
  {
    number: "01",
    title: "Enterprise LLM Orchestration",
    description:
      "A multi-agent platform supporting hierarchical planning, tool-augmented reasoning, task coordination, and reusable model access.",
    tags: ["AutoGen", "CrewAI", "Azure OpenAI", "Kubernetes"],
    metric: "40%",
    metricLabel: "higher task completion"
  },
  {
    number: "02",
    title: "Hybrid Enterprise Search",
    description:
      "A retrieval platform combining dense embeddings, keyword search, metadata filtering, vector databases, and cross-encoder reranking.",
    tags: ["Qdrant", "pgvector", "Elasticsearch", "FAISS"],
    metric: "54%",
    metricLabel: "lower query latency"
  },
  {
    number: "03",
    title: "Structured AI Extraction",
    description:
      "A schema-driven document extraction pipeline using structured model outputs, function calling, validation, and automated quality checks.",
    tags: ["OpenAI API", "Pydantic", "Structured Outputs"],
    metric: "92%",
    metricLabel: "extraction accuracy"
  },
  {
    number: "04",
    title: "High-Performance Inference",
    description:
      "An optimized LLM-serving architecture using caching, batching, containerization, and Kubernetes-based deployment.",
    tags: ["KV Caching", "Batching", "Docker", "Kubernetes"],
    metric: "200ms",
    metricLabel: "p95 latency"
  }
];

function Projects() {
  return (
    <section id="projects" className="section dark-section">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2>Systems designed for the real world.</h2>
        <p>
          A selection of AI and software engineering initiatives focused on
          measurable performance, reliability, and business value.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-arrow">↗</span>
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-metric">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </div>

            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;