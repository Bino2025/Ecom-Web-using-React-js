import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const formRef = useRef(null)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const serviceId =
    import.meta.env.VITE_EMAILJS_SERVICE_ID ||
    import.meta.env.service_kfndmbx ||
    ''
  const templateId =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
    import.meta.env.template_5enoxvp ||
    ''
  const publicKey =
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY ||
    import.meta.env.sRPGcTsgd3N9cBMJd ||
    ''

  const hasEmailConfig = serviceId && templateId && publicKey

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!hasEmailConfig) {
      setStatus({
        type: 'error',
        message:
          'Email is disabled until you add your EmailJS keys to an .env file.',
      })
      return
    }

    setLoading(true)
    setStatus({ type: '', message: '' })

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatus({ type: 'success', message: 'Message sent successfully!' })
        formRef.current?.reset()
      })
      .catch(() => {
        setStatus({
          type: 'error',
          message: 'Something went wrong. Please try again shortly.',
        })
      })
      .finally(() => setLoading(false))
  }

  return (
    <section className="contact-page">
      <div className="contact-card">
        <p className="eyebrow">Connect</p>
        <h1>We would love to hear from you.</h1>
        <p className="muted">
          Questions about sizing, wholesale, styling, or your order? Reach out
          and our concierge team will respond within one business day.
        </p>

        <div className="contact-details">
          <p>
            <strong>Email:</strong> binosha98@gmail.com
          </p>
          <p>
            <strong>Phone:</strong> +919188373097
          </p>
          <p>
            <strong>Hours:</strong> Mon–Fri, 9am – 6pm IST
          </p>
        </div>
      </div>

      <div className="contact-form-card">
        <h2>Send us a note</h2>
        <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
          <label>
            Full Name
            <input type="text" name="user_name" placeholder="Jane Cooper" required />
          </label>
          <label>
            Email Address
            <input
              type="email"
              name="user_email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Subject
            <input type="text" name="subject" placeholder="How can we help?" required />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Share the details so we can assist quickly."
              required
            />
          </label>
          <button className="btn primary full-width" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          {status.message && (
            <p
              className={
                status.type === 'success'
                  ? 'form-status success'
                  : 'form-status error'
              }
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact

