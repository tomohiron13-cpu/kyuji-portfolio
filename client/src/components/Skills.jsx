const skillGroups = [
  {
    title: "Generative AI",
    skills: [
      "Large Language Models",
      "LLM Agents",
      "RAG",
      "Prompt Engineering",
      "Function Calling",
      "Structured Outputs",
      "Multimodal AI"
    ]
  },
  {
    title: "Frameworks",
    skills: [
      "LangChain",
      "LlamaIndex",
      "AutoGen",
      "CrewAI",
      "LangGraph",
      "PyTorch",
      "TensorFlow",
      "Hugging Face"
    ]
  },
  {
    title: "Search and Data",
    skills: [
      "Qdrant",
      "Pinecone",
      "FAISS",
      "pgvector",
      "Elasticsearch",
      "PostgreSQL",
      "MongoDB",
      "Redis"
    ]
  },
  {
    title: "Cloud and MLOps",
    skills: [
      "AWS ECS",
      "AWS SageMaker",
      "GCP Vertex AI",
      "Azure OpenAI",
      "Docker",
      "Kubernetes",
      "MLflow",
      "Langfuse",
      "Prometheus",
      "Grafana"
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p className="eyebrow">Technical toolkit</p>
        <h2>From model to production.</h2>
        <p>
          A broad engineering foundation for designing, deploying, and operating
          modern AI systems.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;