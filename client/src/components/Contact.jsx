import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStatus("Thanks. Your message has been sent.");
      setForm({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      setStatus(error.message || "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <p className="eyebrow">Get in touch</p>
        <h2>Let&apos;s build something intelligent.</h2>
        <p>
          I am open to conversations about Generative AI, LLM platforms,
          machine-learning infrastructure, and senior AI engineering
          opportunities.
        </p>

        <a href="mailto:kyuji1901@gmail.com" className="email-link">
          kyuji1901@gmail.com
        </a>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows="6"
            placeholder="Tell me about your project or opportunity"
          />
        </label>

        <button type="submit" className="primary-button">
          Send message
        </button>

        {status && <p className="form-status">{status}</p>}
      </form>
    </section>
  );
}

export default Contact;