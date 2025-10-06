import { Leaf, Droplets, Award, Heart } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Sustainable',
    description: 'Ethically sourced ingredients from around the world',
  },
  {
    icon: Droplets,
    title: 'Artisanal',
    description: 'Hand-crafted by master perfumers with decades of expertise',
  },
  {
    icon: Award,
    title: 'Award-Winning',
    description: 'Recognized globally for excellence in fragrance design',
  },
  {
    icon: Heart,
    title: 'Cruelty-Free',
    description: 'Never tested on animals, always tested on luxury',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-ivory dark:bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle, #C9A961 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6 fade-in">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-reveal">
              <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
                The Art of Perfumery
              </span>
            </h2>

            <p className="text-lg text-charcoal/80 dark:text-ivory/80 leading-relaxed">
              Since 1892, Ethereal Essence has been crafting fragrances that transcend time. Each bottle represents generations of expertise, combining traditional perfume-making techniques with innovative modern approaches.
            </p>

            <p className="text-lg text-charcoal/80 dark:text-ivory/80 leading-relaxed">
              Our perfumers travel the world to discover the finest ingredients—from Bulgarian rose valleys to Indonesian patchouli forests. Every scent tells a story of dedication, passion, and the pursuit of olfactory perfection.
            </p>

            <div className="pt-4">
              <a
                href="#quiz"
                className="inline-block px-8 py-4 bg-gradient-to-r from-gold to-mauve text-ivory font-medium rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Discover Your Signature Scent
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Perfume ingredients"
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/7795998/pexels-photo-7795998.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Perfume bottle"
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/7796366/pexels-photo-7796366.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Perfume creation"
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/7796378/pexels-photo-7796378.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Luxury perfume"
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-blush/20 to-mauve/20 dark:from-gold/10 dark:to-mauve/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/20 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 text-charcoal dark:text-ivory">
                  {feature.title}
                </h3>
                <p className="text-sm text-charcoal/70 dark:text-ivory/70">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
