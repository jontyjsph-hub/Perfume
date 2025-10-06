import { Sparkles } from 'lucide-react';
import MistEffect from './MistEffect';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-ivory via-blush/20 to-mauve/20 dark:from-charcoal dark:via-charcoal/95 dark:to-mauve/30"
    >
      <MistEffect />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gold/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-mauve/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blush/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="flex justify-center mb-6 animate-float">
          <Sparkles className="w-12 h-12 text-gold" />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-reveal leading-tight">
          <span className="block bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
            Awaken Your Senses
          </span>
          <span className="block text-3xl md:text-5xl lg:text-6xl mt-4 text-charcoal dark:text-ivory/90">
            Leave a Lasting Impression
          </span>
        </h1>

        <p className="text-lg md:text-xl text-charcoal/80 dark:text-ivory/70 max-w-2xl mx-auto mb-12 leading-relaxed fade-in" style={{ animationDelay: '0.3s' }}>
          Discover fragrances that transcend time. Each bottle tells a story of elegance, luxury, and unforgettable moments.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in" style={{ animationDelay: '0.6s' }}>
          <a
            href="#collection"
            className="group relative px-8 py-4 bg-gradient-to-r from-gold to-mauve text-ivory font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            <span className="relative z-10">Shop Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-mauve to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <a
            href="#quiz"
            className="px-8 py-4 border-2 border-gold text-charcoal dark:text-ivory font-medium rounded-full hover:bg-gold hover:text-ivory dark:hover:text-charcoal transition-all duration-300 hover:scale-105"
          >
            Discover Your Scent
          </a>
        </div>

        <div className="mt-20 flex justify-center gap-12 text-sm fade-in" style={{ animationDelay: '0.9s' }}>
          <div className="text-center">
            <div className="text-3xl font-serif font-bold text-gold mb-1">50+</div>
            <div className="text-charcoal/60 dark:text-ivory/60 uppercase tracking-wider text-xs">Signature Scents</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-serif font-bold text-gold mb-1">100%</div>
            <div className="text-charcoal/60 dark:text-ivory/60 uppercase tracking-wider text-xs">Artisanal</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-serif font-bold text-gold mb-1">15K+</div>
            <div className="text-charcoal/60 dark:text-ivory/60 uppercase tracking-wider text-xs">Happy Clients</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gold rounded-full mt-2 animate-scroll" />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes scroll {
          0% { opacity: 0; transform: translateY(0); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateY(12px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-scroll { animation: scroll 2s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
