import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-2xl font-bold mb-3">
              Uz<span className="text-amber">Shop</span>
            </p>
            <p className="text-stone text-sm leading-relaxed">
              O'zbekistonning eng qulay onlayn do'koni
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-widest text-amber">Havolalar</h4>
            <ul className="space-y-2 text-sm text-stone">
              <li><Link to="/" className="hover:text-cream transition-colors">Bosh sahifa</Link></li>
              <li><Link to="/products" className="hover:text-cream transition-colors">Mahsulotlar</Link></li>
              <li><Link to="/cart" className="hover:text-cream transition-colors">Savat</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-widest text-amber">Yordam</h4>
            <ul className="space-y-2 text-sm text-stone">
              <li><a href="#" className="hover:text-cream transition-colors">Aloqa</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Yetkazib berish</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Qaytarish siyosati</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-widest text-amber">Ijtimoiy tarmoqlar</h4>
            <ul className="space-y-2 text-sm text-stone">
              <li><a href="#" className="hover:text-cream transition-colors">Telegram</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-stone text-xs">
          © 2024 UzShop. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  )
}
