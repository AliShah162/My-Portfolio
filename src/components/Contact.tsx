import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // In a real application, you would send this data to a backend service
    setTimeout(() => {
      alert('Thank you for your message! I\'ll get back to you soon.');
      setIsSubmitting(false);
    }, 1000);
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { icon: <Github size={24} />, href: 'https://github.com/AliShah162?tab=repositories', label: 'GitHub' },
    { icon: <Linkedin size={24} />, href: 'https://www.linkedin.com/in/nalain-haider-64b6ab37b/', label: 'LinkedIn' },
  ];

  const contactInfo = [
    { icon: <Mail size={20} />, label: 'Email', value: 'nalain486@gmail.com', href: 'mailto:nalain486@gmail.com' },
    { icon: <Phone size={20} />, label: 'Phone', value: '+923264998321' },
    { icon: <MapPin size={20} />, label: 'Location', value: 'Gujranwala, Pakistan' },
  ];

  return (
    <section id="contact" className="section-padding bg-white dark:bg-navy-900">
      <div className="container-padding">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-6">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto">
            I'm always interested in new opportunities and collaborations.<br/>
            Let's connect and discuss how we can work together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-bold text-navy-900 dark:text-white mb-8">
              Let's Connect
            </h3>
            <p className="text-lg text-navy-700 dark:text-navy-300 mb-10 leading-relaxed">
              Feel free to reach out for any inquiries, collaborations, or just to say hello. 
              I'm always excited to meet fellow developers and discuss new opportunities.
            </p>
            
            <div className="space-y-6 mb-12">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-6 group">
                  <div className="bg-teal-100 dark:bg-teal-900/30 p-4 rounded-xl text-teal-600 dark:text-teal-400 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-bold text-navy-900 dark:text-white text-lg">{item.label}</p>
                    {item.href ? (
                      <a 
                        href={item.href}
                        className="text-navy-600 dark:text-navy-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-navy-600 dark:text-navy-300">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-xl font-bold text-navy-900 dark:text-white mb-6">Follow Me</h4>
              <div className="flex gap-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="bg-navy-100 dark:bg-navy-800 p-4 rounded-xl text-navy-600 dark:text-navy-300 hover:bg-teal-600 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="card p-10">
              <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-8">Send Message</h3>
              
              <div className="mb-8">
                <label htmlFor="name" className="block text-sm font-bold text-navy-900 dark:text-white mb-3">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border-2 border-navy-200 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-300 bg-white dark:bg-navy-800 text-navy-900 dark:text-white"
                  placeholder="Your full name"
                />
              </div>
              
              <div className="mb-8">
                <label htmlFor="email" className="block text-sm font-bold text-navy-900 dark:text-white mb-3">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 border-2 border-navy-200 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-300 bg-white dark:bg-navy-800 text-navy-900 dark:text-white"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-bold text-navy-900 dark:text-white mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-6 py-4 border-2 border-navy-200 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-300 bg-white dark:bg-navy-800 text-navy-900 dark:text-white resize-none"
                  placeholder="Tell me about your project or just say hello!"
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-3 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;