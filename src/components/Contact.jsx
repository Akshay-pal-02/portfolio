import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useInView } from '../hooks/useInView';
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
} from 'react-icons/hi';
import { FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

export default function Contact() {
  const { dark } = useTheme();
  const [ref, inView] = useInView(0.15);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '764194bc-e7da-4f12-83fc-bab22a8980c5',
          subject: `🔔 New Portfolio Message from ${form.name}`,
          from_name: 'Portfolio Contact Form',
          replyto: form.email,
          botcheck: '',
          'Sender Name': form.name,
          'Sender Email': form.email,
          'Message': form.message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setSending(false);
    }
  };

  const socials = [
    { icon: <HiOutlineMail size={22} />, label: 'akashypal176@gmail.com', href: 'mailto:akash@example.com' },
    { icon: <FiLinkedin size={22} />, label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/akshay-pal-791269321/' },
    { icon: <FiGithub size={22} />, label: 'GitHub Profile', href: 'https://github.com/Akshay-pal-02' },
    { icon: <HiOutlineLocationMarker size={22} />, label: 'India', href: null },
  ];

  return (
    <section id="contact" ref={ref} className={`section-padding ${dark ? 'bg-navy-950' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto">
        <div className={`reveal ${inView ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className={`max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Have a question or want to work together? Drop me a message!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-navy-500 to-purple-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Sidebar */}
          <div
            className={`reveal-left ${inView ? 'visible' : ''} lg:col-span-2 flex flex-col gap-5`}
            style={{ transitionDelay: '0.2s' }}
          >
            {socials.map((s) => (
              <div
                key={s.label}
                className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${dark
                  ? 'bg-navy-900/60 hover:bg-navy-800/60'
                  : 'bg-navy-50 hover:bg-navy-100'
                  }`}
              >
                <span
                  className={`p-3 rounded-lg ${dark
                    ? 'bg-navy-800 text-navy-400'
                    : 'bg-white text-navy-600 shadow-sm'
                    }`}
                >
                  {s.icon}
                </span>
                {s.href ? (
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`text-sm font-medium hover:text-navy-500 transition-colors ${dark ? 'text-gray-300' : 'text-navy-800'
                      }`}
                  >
                    {s.label}
                  </a>
                ) : (
                  <span className={`text-sm font-medium ${dark ? 'text-gray-300' : 'text-navy-800'}`}>
                    {s.label}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className={`reveal-right ${inView ? 'visible' : ''} lg:col-span-3 p-8 rounded-2xl ${dark ? 'glass border-navy-700/40' : 'glass-light'
              }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="name" className={`block text-sm font-medium mb-2 ${dark ? 'text-gray-300' : 'text-navy-700'}`}>
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-navy-500/50 ${dark
                    ? 'bg-navy-900/60 border border-navy-700/50 text-gray-200 placeholder:text-gray-600'
                    : 'bg-white border border-gray-200 text-navy-900 placeholder:text-gray-400'
                    }`}
                />
              </div>
              <div>
                <label htmlFor="email" className={`block text-sm font-medium mb-2 ${dark ? 'text-gray-300' : 'text-navy-700'}`}>
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@email.com"
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-navy-500/50 ${dark
                    ? 'bg-navy-900/60 border border-navy-700/50 text-gray-200 placeholder:text-gray-600'
                    : 'bg-white border border-gray-200 text-navy-900 placeholder:text-gray-400'
                    }`}
                />
              </div>
            </div>
            <div className="mb-5">
              <label htmlFor="message" className={`block text-sm font-medium mb-2 ${dark ? 'text-gray-300' : 'text-navy-700'}`}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className={`w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all focus:ring-2 focus:ring-navy-500/50 ${dark
                  ? 'bg-navy-900/60 border border-navy-700/50 text-gray-200 placeholder:text-gray-600'
                  : 'bg-white border border-gray-200 text-navy-900 placeholder:text-gray-400'
                  }`}
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-navy-600 to-purple-600 text-white font-semibold shadow-lg shadow-navy-500/25 hover:shadow-navy-500/40 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${sending ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <FiSend size={16} className={sending ? 'animate-spin' : ''} />
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            {submitted && (
              <p className="mt-4 text-sm font-medium text-emerald-500 animate-fadeInUp">
                ✓ Message sent successfully! I&apos;ll get back to you soon.
              </p>
            )}

            {error && (
              <p className="mt-4 text-sm font-medium text-red-500 animate-fadeInUp">
                ✗ {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
