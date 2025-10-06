import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gold/20 via-mauve/20 to-blush/20 dark:from-gold/10 dark:via-mauve/10 dark:to-blush/10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-mauve rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/20 rounded-full mb-6">
            <Mail className="w-8 h-8 text-gold" />
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-reveal">
            <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
              Join the Essence Club
            </span>
          </h2>

          <p className="text-lg text-charcoal/70 dark:text-ivory/70 mb-8 max-w-2xl mx-auto">
            Subscribe to receive exclusive offers, new fragrance launches, and perfume tips from our master perfumers
          </p>

          {subscribed ? (
            <div className="flex items-center justify-center gap-3 text-gold animate-fade-in">
              <CheckCircle className="w-6 h-6" />
              <span className="text-lg font-medium">
                Thank you for subscribing! Check your inbox.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-6 py-4 rounded-full bg-ivory dark:bg-charcoal border-2 border-charcoal/20 dark:border-ivory/20 focus:border-gold focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-gold to-mauve text-ivory font-medium rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105 whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </div>
              <p className="text-xs text-charcoal/50 dark:text-ivory/50 mt-4">
                By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
              </p>
            </form>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-charcoal/10 dark:border-ivory/10">
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-gold mb-1">15K+</div>
              <div className="text-sm text-charcoal/60 dark:text-ivory/60">Subscribers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-gold mb-1">20%</div>
              <div className="text-sm text-charcoal/60 dark:text-ivory/60">First Order</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-gold mb-1">Monthly</div>
              <div className="text-sm text-charcoal/60 dark:text-ivory/60">Exclusives</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-bold text-gold mb-1">Free</div>
              <div className="text-sm text-charcoal/60 dark:text-ivory/60">Samples</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
