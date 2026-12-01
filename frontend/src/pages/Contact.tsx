import React, { useState } from 'react';
import Button from '../components/Button';
import contactBg from '../assets/images/contact-bg.jpg';
import { FORMSPREE_ENDPOINT } from '../config/formspree';
import { API_URL } from '../config/api';
import useSEO from '../utils/useSEO';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Order Inquiry',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useSEO({
    title: 'Contact Customer Support | PureProtocol Store',
    description: 'Get in touch with PureProtocol customer support team. Questions about orders, Joe Tippens Protocol, or product inquiries.',
    canonical: '/contact',
    keywords: 'contact PureProtocol, online pharmacy support, customer service, email, phone',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const [formspreeResult, backendResult] = await Promise.allSettled([
      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Contact] ${formData.subject}`,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      }),
      fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      }),
    ]);

    const formspreeOk = formspreeResult.status === 'fulfilled' && formspreeResult.value.ok;
    const backendOk = backendResult.status === 'fulfilled' && backendResult.value.ok;

    setSubmitting(false);

    if (formspreeOk || backendOk) {
      setSucceeded(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Order Inquiry',
        message: '',
      });
    } else {
      setError('Unable to send your message right now. Please try again or email Joe.tippens@email.com.');
    }
  };

  if (succeeded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-sm max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Message Sent</h2>
          <p className="text-gray-600 mb-6">Thank you for contacting us. Our support team will respond to your inquiry within 24 hours.</p>
          <Button onClick={() => setSucceeded(false)} variant="outline">Send Another Message</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-64 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/60 z-10"></div>
        <img
          src={contactBg}
          alt="Contact Support"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">Contact Us</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-2xl py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-600">Have a question about your order or our products? Fill out the form below.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-8 rounded-lg border border-gray-200 shadow-sm">
          {error && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-rose-500 focus:border-rose-500"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-rose-500 focus:border-rose-500"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <select
              id="contact-subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
            >
              <option>Order Inquiry</option>
              <option>Product Question</option>
              <option>Shipping Issue</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              placeholder="How can we assist you today?"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-700 text-white px-6 py-3 rounded-md font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 hover:bg-green-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
