import { motion as Motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Phone, Copy, Check, Send } from 'lucide-react';
import { useState } from 'react';
import SpotlightSection from './SpotlightSection';

export default function Contact() {
  const [ref, inView] = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('rishirajnatj@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('message', formData.message);
      data.append('_subject', `New message from portfolio: ${formData.name || 'Visitor'}`);
      data.append('_template', 'table');
      data.append('_captcha', 'false');

      const response = await fetch('https://formsubmit.co/ajax/rishirajnatj@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: data,
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const result = await response.json();
      if (result.success === 'true' || result.success === true) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
        if (result.message) {
          setErrorMessage(result.message);
        }
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitStatus(null);
        setErrorMessage('');
      }, 6000);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'rishirajnatj@gmail.com',
      href: 'mailto:rishirajnatj@gmail.com',
      actionable: true,
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 8240992946',
      href: 'tel:+918240992946',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Kolkata, West Bengal, India',
      href: null,
    },
  ];

  return (
    <SpotlightSection
      id="contact"
      label="CONTACT"
      ref={ref}
      className="section-shell bg-background"
    >
      <div className="page-width">
        <Motion.div
          className="section-intro"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 className="section-heading text-foreground">Let&apos;s build something useful.</h2>
          </div>
          <p className="section-copy">
            I&apos;m open to web developer roles, internships, and product
            collaborations. Email me directly or send a note here.
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
          <Motion.div
            className="contact-details grid grid-cols-1"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
                Open to roles and collaborations.
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                I can contribute to responsive interfaces, practical APIs,
                and the product details that connect them.
              </p>
            </div>

            <div>
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="contact-item flex items-center justify-between gap-3 sm:gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <div className="shrink-0 text-muted">
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <div className="min-w-0 wrap-anywhere">
                        <p className="text-sm text-muted-2">
                          {item.title}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block text-sm sm:text-base font-semibold text-foreground hover:text-primary"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm sm:text-base font-semibold text-foreground">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {item.actionable && (
                      <button
                        onClick={handleCopyEmail}
                        className="rounded p-2 text-muted hover:bg-surface-3 hover:text-foreground transition-colors shrink-0 active:scale-95"
                        title="Copy email to clipboard"
                        aria-label="Copy email"
                      >
                        {copiedEmail ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </Motion.div>

          <Motion.div
            className="contact-form"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Alex Smith"
                  className="input-minimal"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="input-minimal"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project or idea..."
                  className="input-minimal resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-slide-fill flex w-full items-center justify-center gap-2 rounded bg-primary px-6 py-4 font-semibold text-primary-foreground transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <Motion.div
                  role="status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-600 sm:col-span-2 dark:text-emerald-400"
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </Motion.div>
              )}

              {submitStatus === 'error' && (
                <Motion.div
                  role="alert"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm font-medium text-rose-600 sm:col-span-2 dark:text-rose-400"
                >
                  <p>{errorMessage || 'The form could not send your message.'}</p>
                  <p>
                    Please{' '}
                    <a className="underline font-semibold" href="mailto:rishirajnatj@gmail.com">
                      email me directly at rishirajnatj@gmail.com
                    </a>.
                  </p>
                </Motion.div>
              )}
            </form>
          </Motion.div>
        </div>
      </div>
    </SpotlightSection>
  );
}
