import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Heart } from 'lucide-react';

const perfumes = [
  {
    id: 1,
    name: 'Velvet Dreams',
    category: 'Floral',
    price: 149,
    image: 'https://images.pexels.com/photos/7796378/pexels-photo-7796378.jpeg?auto=compress&cs=tinysrgb&w=800',
    notes: ['Rose', 'Jasmine', 'Vanilla'],
    description: 'A romantic blend that captures the essence of midnight gardens',
  },
  {
    id: 2,
    name: 'Golden Aura',
    category: 'Oriental',
    price: 189,
    image: 'https://images.pexels.com/photos/7796373/pexels-photo-7796373.jpeg?auto=compress&cs=tinysrgb&w=800',
    notes: ['Amber', 'Sandalwood', 'Musk'],
    description: 'Warm and sensual, perfect for evening sophistication',
  },
  {
    id: 3,
    name: 'Ethereal Bloom',
    category: 'Fresh',
    price: 129,
    image: 'https://images.pexels.com/photos/7796366/pexels-photo-7796366.jpeg?auto=compress&cs=tinysrgb&w=800',
    notes: ['Citrus', 'Peony', 'White Tea'],
    description: 'Light and refreshing, capturing spring mornings',
  },
  {
    id: 4,
    name: 'Midnight Mystique',
    category: 'Woody',
    price: 169,
    image: 'https://images.pexels.com/photos/7795998/pexels-photo-7795998.jpeg?auto=compress&cs=tinysrgb&w=800',
    notes: ['Oud', 'Cedar', 'Vetiver'],
    description: 'Deep and mysterious, for those who dare to be different',
  },
];

export default function PerfumeSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % perfumes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + perfumes.length) % perfumes.length);
  };

  const currentPerfume = perfumes[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-b from-ivory to-blush/10 dark:from-charcoal dark:to-mauve/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-reveal">
            <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
              Signature Collection
            </span>
          </h2>
          <p className="text-lg text-charcoal/70 dark:text-ivory/70 max-w-2xl mx-auto">
            Handcrafted perfumes that define elegance and sophistication
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-mauve/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={currentPerfume.image}
                  alt={currentPerfume.name}
                  className="w-full h-full object-cover image-zoom"
                />
                <div className="absolute top-4 right-4 bg-gold text-ivory px-4 py-2 rounded-full text-sm font-semibold">
                  {currentPerfume.category}
                </div>
              </div>
            </div>

            <div className="space-y-6 fade-in">
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-charcoal dark:text-ivory">
                {currentPerfume.name}
              </h3>

              <p className="text-lg text-charcoal/70 dark:text-ivory/70 leading-relaxed">
                {currentPerfume.description}
              </p>

              <div>
                <h4 className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">
                  Fragrance Notes
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentPerfume.notes.map((note) => (
                    <span
                      key={note}
                      className="px-4 py-2 bg-mauve/20 dark:bg-mauve/30 text-charcoal dark:text-ivory rounded-full text-sm"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <span className="text-3xl font-serif font-bold text-gold">
                  ${currentPerfume.price}
                </span>
                <span className="text-sm text-charcoal/60 dark:text-ivory/60">50ml</span>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-gold to-mauve text-ivory font-medium rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="p-4 border-2 border-gold text-gold rounded-full hover:bg-gold hover:text-ivory transition-all duration-300">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-12">
            <button
              onClick={prevSlide}
              className="p-3 bg-gold/20 hover:bg-gold hover:text-ivory rounded-full transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {perfumes.map((_, index) => (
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
              onClick={nextSlide}
              className="p-3 bg-gold/20 hover:bg-gold hover:text-ivory rounded-full transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
