function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <p className="eyebrow">Senior AI Engineer · Tokyo, Japan</p>

        <h1>
          Building intelligent systems
          <span> that work in production.</span>
        </h1>

        <p className="hero-description">
          I design and deploy production-grade Generative AI systems,
          including LLM agents, RAG platforms, multimodal applications,
          scalable inference services, and MLOps infrastructure.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#projects">
            Explore my work
          </a>

          <a
            className="secondary-button"
            href="mailto:kyuji1901@gmail.com"
          >
            Contact me
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>8+</strong>
            <span>Years software engineering</span>
          </div>

          <div>
            <strong>7+</strong>
            <span>Years AI/ML experience</span>
          </div>

          <div>
            <strong>4</strong>
            <span>Technical domains</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orb orb-one" />
        <div className="orb orb-two" />

        <div className="system-card">
          <div className="card-header">
            <span className="status-dot" />
            <span>AI SYSTEM STATUS</span>
          </div>

          <div className="system-line">
            <span>LLM orchestration</span>
            <b>ACTIVE</b>
          </div>

          <div className="system-line">
            <span>Retrieval pipeline</span>
            <b>99.9%</b>
          </div>

          <div className="system-line">
            <span>Inference latency</span>
            <b>200ms</b>
          </div>

          <div className="code-block">
            <span>agent</span>
            <span>→ retrieve</span>
            <span>→ reason</span>
            <span>→ respond</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;