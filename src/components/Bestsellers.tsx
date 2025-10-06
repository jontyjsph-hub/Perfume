import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';

const bestsellers = [
  {
    id: 1,
    name: 'Rose Noir',
    category: 'Floral',
    price: 159,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.pexels.com/photos/7796378/pexels-photo-7796378.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Amber Luxe',
    category: 'Oriental',
    price: 179,
    rating: 4.8,
    reviews: 198,
    image: 'https://images.pexels.com/photos/7796373/pexels-photo-7796373.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Ocean Breeze',
    category: 'Fresh',
    price: 139,
    rating: 4.7,
    reviews: 312,
    image: 'https://images.pexels.com/photos/7796366/pexels-photo-7796366.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Trending',
  },
  {
    id: 4,
    name: 'Sandalwood Silk',
    category: 'Woody',
    price: 169,
    rating: 4.9,
    reviews: 267,
    image: 'https://images.pexels.com/photos/7795998/pexels-photo-7795998.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Exclusive',
  },
  {
    id: 5,
    name: 'Jasmine Moon',
    category: 'Floral',
    price: 149,
    rating: 4.8,
    reviews: 189,
    image: 'https://images.pexels.com/photos/7796331/pexels-photo-7796331.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Limited',
  },
  {
    id: 6,
    name: 'Velvet Oud',
    category: 'Oriental',
    price: 199,
    rating: 5.0,
    reviews: 156,
    image: 'https://images.pexels.com/photos/7795864/pexels-photo-7795864.jpeg?auto=compress&cs=tinysrgb&w=600',
    badge: 'Bestseller',
  },
];

function ProductCard({ product, index }: { product: typeof bestsellers[0]; index: number }) {
  const { ref, tilt } = useTilt(8);

  return (
    <div
      ref={ref}
      className="card-3d group relative bg-ivory dark:bg-charcoal/50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 fade-in"
      style={{
        animationDelay: `${index * 0.1}s`,
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
      }}
    >
      <div className="absolute top-4 left-4 z-10 bg-gold text-ivory px-3 py-1 rounded-full text-xs font-semibold">
        {product.badge}
      </div>

      <button className="absolute top-4 right-4 z-10 p-2 bg-ivory/90 dark:bg-charcoal/90 rounded-full hover:bg-gold hover:text-ivory transition-all duration-300 hover:scale-110">
        <Heart className="w-5 h-5" />
      </button>

      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover image-zoom"
        />
      </div>

      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-mauve font-semibold">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-semibold">{product.rating}</span>
            <span className="text-xs text-charcoal/50 dark:text-ivory/50">
              ({product.reviews})
            </span>
          </div>
        </div>

        <h3 className="text-xl font-serif font-bold text-charcoal dark:text-ivory">
          {product.name}
        </h3>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-serif font-bold text-gold">
            ${product.price}
          </span>
          <button className="p-3 bg-gradient-to-r from-gold to-mauve text-ivory rounded-full hover:shadow-xl transition-all duration-300 hover:scale-110">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Bestsellers() {
  return (
    <section id="collection" className="py-24 bg-gradient-to-b from-blush/10 to-ivory dark:from-mauve/10 dark:to-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-reveal">
            <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
              Bestselling Fragrances
            </span>
          </h2>
          <p className="text-lg text-charcoal/70 dark:text-ivory/70 max-w-2xl mx-auto">
            Discover our most beloved scents, chosen by thousands of discerning customers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#collection"
            className="inline-block px-8 py-4 border-2 border-gold text-charcoal dark:text-ivory font-medium rounded-full hover:bg-gold hover:text-ivory dark:hover:text-charcoal transition-all duration-300 hover:scale-105"
          >
            View Full Collection
          </a>
        </div>
      </div>
    </section>
  );
}
