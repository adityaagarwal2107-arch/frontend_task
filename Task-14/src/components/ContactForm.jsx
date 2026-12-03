import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedData(formData);
  }

  function handleReset() {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setSubmittedData(null);
  }

  return (
    <div className="form-layout">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="What is this about?"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button className="submit-button" type="submit">
            Submit message
          </button>
          <button className="reset-button" type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {submittedData && (
        <section className="submitted-card" aria-live="polite">
          <div className="success-mark">✓</div>
          <p className="success-label">FORM SUBMITTED</p>
          <h2>Thank you, {submittedData.name}!</h2>
          <p className="submitted-intro">Here are the details you submitted:</p>

          <dl className="submitted-details">
            <div>
              <dt>Name</dt>
              <dd>{submittedData.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{submittedData.email}</dd>
            </div>
            <div>
              <dt>Subject</dt>
              <dd>{submittedData.subject}</dd>
            </div>
            <div>
              <dt>Message</dt>
              <dd>{submittedData.message}</dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}

export default ContactForm;
