import { Heart, Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    shop: ['New Arrivals', 'Bestsellers', 'Gift Sets', 'Travel Size'],
    about: ['Our Story', 'Perfumers', 'Sustainability', 'Press'],
    help: ['FAQs', 'Shipping', 'Returns', 'Contact Us'],
  };

  return (
    <footer className="bg-charcoal dark:bg-black text-ivory">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-serif font-bold mb-4">
              <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
                Ethereal Essence
              </span>
            </h3>
            <p className="text-ivory/70 mb-6 leading-relaxed">
              Crafting luxury fragrances since 1892. Each bottle tells a story of elegance, passion, and timeless sophistication.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gold/20 hover:bg-gold rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-ivory/70 hover:text-gold transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4">About</h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-ivory/70 hover:text-gold transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Help</h4>
            <ul className="space-y-2">
              {footerLinks.help.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-ivory/70 hover:text-gold transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-ivory/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-ivory/50">
              © 2024 Ethereal Essence. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-ivory/70">
              <span>Made with</span>
              <Heart className="w-4 h-4 fill-gold text-gold" />
              <span>in Paris</span>
            </div>
            <div className="flex gap-6 text-sm text-ivory/50">
              <a href="#" className="hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
