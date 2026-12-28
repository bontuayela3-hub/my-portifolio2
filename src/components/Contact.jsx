import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  MailIcon,
  GithubIcon,
  ArrowUpRightIcon,
  CopyIcon,
  CheckIcon,
} from './Icons';

export default function Contact() {
  const { contact, brand } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: no-op if clipboard API is unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    setStatus('sent');
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section section--bordered contact">
      <div className="container contact__grid">
        <div className="contact__left" data-reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 className="contact__title">{contact.heading}</h2>
          <p className="contact__desc">{contact.description}</p>

          <div className="contact__links">
            <div className="contact-link-row">
              <a href={`mailto:${brand.email}`} className="contact-link-card">
                <span className="contact-link-card__left">
                  <MailIcon size={16} />
                  <span>{brand.email}</span>
                </span>
                <ArrowUpRightIcon size={14} className="contact-link-card__arrow" />
              </a>
              <button
                type="button"
                className={`copy-btn ${copied ? 'copy-btn--copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copied ? 'Copied!' : 'Copy email address'}
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              </button>
            </div>

            <a
              href={brand.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-card__left">
                <GithubIcon size={16} />
                <span>{brand.githubLabel}</span>
              </span>
              <ArrowUpRightIcon size={14} className="contact-link-card__arrow" />
            </a>
          </div>
        </div>

        <div className="contact__right" data-reveal>
          <div className="contact-card">
            <div className="contact-card__header">
              <span className="status-dot" aria-hidden="true" />
              <span>{contact.terminalLabel}</span>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  YOUR NAME
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  EMAIL
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  className="form-input form-textarea"
                  placeholder="What are you building?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {status === 'error' && (
                <p className="form-feedback form-feedback--error">
                  Please fill in your name, email, and message.
                </p>
              )}

              {status === 'sent' && (
                <p className="form-feedback form-feedback--success">
                  Message ready! Opening your email client to send to {brand.email}.
                </p>
              )}

              <button type="submit" className="btn btn--primary btn--full">
                <span>SEND MESSAGE</span>
                <ArrowUpRightIcon size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
