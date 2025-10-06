import { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Isabella Martinez',
    role: 'Fashion Designer',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'Ethereal Essence has become my signature. The quality is unmatched, and I receive compliments everywhere I go. Truly a masterpiece in a bottle.',
  },
  {
    id: 2,
    name: 'Sophia Chen',
    role: 'CEO & Entrepreneur',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'I\'ve tried countless luxury perfumes, but nothing compares to Ethereal Essence. The scent lasts all day and evolves beautifully. Worth every penny.',
  },
  {
    id: 3,
    name: 'Olivia Thompson',
    role: 'Lifestyle Influencer',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'The Discover Your Scent quiz led me to my perfect fragrance. It\'s like they read my soul. My followers keep asking what perfume I\'m wearing!',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-br from-mauve/20 via-ivory to-blush/20 dark:from-mauve/20 dark:via-charcoal dark:to-gold/10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Quote className="absolute top-20 left-20 w-64 h-64 text-gold" />
        <Quote className="absolute bottom-20 right-20 w-48 h-48 text-mauve rotate-180" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-reveal">
            <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
              Loved by Thousands
            </span>
          </h2>
          <p className="text-lg text-charcoal/70 dark:text-ivory/70">
            See what our customers say about their Ethereal Essence experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-ivory/80 dark:bg-charcoal/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-gold shadow-xl">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="flex justify-center md:justify-start gap-1 mb-2">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-lg md:text-xl text-charcoal/80 dark:text-ivory/80 leading-relaxed italic">
                  "{current.text}"
                </p>

                <div>
                  <h4 className="text-xl font-serif font-bold text-charcoal dark:text-ivory">
                    {current.name}
                  </h4>
                  <p className="text-sm text-mauve">{current.role}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-gold/20 hover:bg-gold hover:text-ivory rounded-full transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-8 bg-gold'
                        : 'w-2 bg-charcoal/20 dark:bg-ivory/20 hover:bg-gold/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-3 bg-gold/20 hover:bg-gold hover:text-ivory rounded-full transition-all duration-300 hover:scale-110"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
