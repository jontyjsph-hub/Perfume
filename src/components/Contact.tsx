import { MapPin, Phone, Mail, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-ivory dark:bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-reveal">
            <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h2>
          <p className="text-lg text-charcoal/70 dark:text-ivory/70">
            We'd love to hear from you. Let's create something beautiful together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blush/20 to-mauve/20 dark:from-gold/10 dark:to-mauve/20 rounded-3xl p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-charcoal dark:text-ivory">
                    Visit Our Boutique
                  </h3>
                  <p className="text-charcoal/70 dark:text-ivory/70">
                    123 Luxury Avenue<br />
                    Paris, France 75008
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-charcoal dark:text-ivory">
                    Call Us
                  </h3>
                  <p className="text-charcoal/70 dark:text-ivory/70">
                    +33 1 23 45 67 89<br />
                    Mon-Sat: 10AM - 7PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-charcoal dark:text-ivory">
                    Email Us
                  </h3>
                  <p className="text-charcoal/70 dark:text-ivory/70">
                    contact@etherealessence.com<br />
                    support@etherealessence.com
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif font-bold text-2xl mb-4 text-charcoal dark:text-ivory">
                Follow Our Journey
              </h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 text-charcoal dark:text-ivory hover:text-ivory"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 text-charcoal dark:text-ivory hover:text-ivory"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 text-charcoal dark:text-ivory hover:text-ivory"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-ivory/80 dark:bg-charcoal/50 backdrop-blur-lg rounded-3xl p-8 shadow-xl">
            {submitted ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/20 rounded-full">
                    <Send className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-charcoal dark:text-ivory">
                    Message Sent!
                  </h3>
                  <p className="text-charcoal/70 dark:text-ivory/70">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-charcoal dark:text-ivory">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-ivory dark:bg-charcoal border-2 border-charcoal/20 dark:border-ivory/20 focus:border-gold focus:outline-none transition-colors"
                    placeholder="Isabella Martinez"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-charcoal dark:text-ivory">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-ivory dark:bg-charcoal border-2 border-charcoal/20 dark:border-ivory/20 focus:border-gold focus:outline-none transition-colors"
                    placeholder="isabella@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-charcoal dark:text-ivory">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-6 py-4 rounded-2xl bg-ivory dark:bg-charcoal border-2 border-charcoal/20 dark:border-ivory/20 focus:border-gold focus:outline-none transition-colors resize-none"
                    placeholder="Tell us what you're looking for..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-gold to-mauve text-ivory font-medium rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
