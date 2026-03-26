import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ["electronics", "jewelery", "men's clothing", "women's clothing"]
const CATEGORY_UZ = {
  "electronics": "Elektronika",
  "jewelery": "Zargarlik",
  "men's clothing": "Erkaklar",
  "women's clothing": "Ayollar"
}
const CATEGORY_ICONS = {
  "electronics": "💻",
  "jewelery": "💍",
  "men's clothing": "👔",
  "women's clothing": "👗"
}

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=8')
      .then(r => r.json())
      .then(data => { setFeatured(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="pt-16">

      {/* Hero */}
      <section className="min-h-[88vh] flex items-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-amber/10 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-sand/60 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full py-20">
          <div className="fade-up">
            <p className="text-amber font-medium text-sm uppercase tracking-[0.2em] mb-4">
              O'zbekiston №1 Do'koni
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-espresso leading-tight mb-6">
              Sifatli<br />
              <span className="text-amber">Mahsulotlar</span><br />
              Sizga Yetib
            </h1>
            <p className="text-espresso/60 text-lg mb-8 leading-relaxed max-w-md">
              Minglab mahsulotlar orasidan o'zingizga mosini toping. Tez yetkazib berish va sifat kafolati.
            </p>
            <div className="flex gap-4">
              <Link to="/products"
                className="bg-espresso text-cream px-8 py-3.5 rounded-full font-medium
                  hover:bg-amber transition-all duration-300 text-sm">
                Xarid qilish →
              </Link>
              <Link to="/products"
                className="border border-espresso/20 text-espresso px-8 py-3.5 rounded-full font-medium
                  hover:border-amber hover:text-amber transition-all duration-300 text-sm">
                Katalog
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-sand">
              {[['10K+', 'Mahsulot'], ['50K+', 'Mijoz'], ['4.9★', 'Reyting']].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-2xl font-bold text-espresso">{num}</div>
                  <div className="text-xs text-espresso/50 font-medium mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative hidden md:flex items-center justify-center fade-in">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sand to-amber/20 rotate-6" />
              <div className="absolute inset-0 rounded-3xl bg-white flex items-center justify-center overflow-hidden">
                <img
                  src="https://fakestoreapi.com/img/81fAn1hh7AL._AC_SX466_.jpg"
                  alt="Featured product"
                  className="w-56 h-56 object-contain drop-shadow-xl"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-amber text-white rounded-2xl px-5 py-3 shadow-lg">
                <div className="text-xs opacity-80">Eng Ko'p Sotilgan</div>
                <div className="font-display text-lg font-bold">Bu Hafta</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-espresso">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold text-cream text-center mb-10">
            Kategoriyalar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="group bg-white/5 hover:bg-amber/20 border border-white/10 hover:border-amber/40
                  rounded-2xl p-6 text-center transition-all duration-300"
              >
                <div className="text-3xl mb-3">{CATEGORY_ICONS[cat]}</div>
                <div className="text-cream font-medium text-sm">{CATEGORY_UZ[cat]}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-amber text-sm font-medium uppercase tracking-widest mb-2">Tanlov</p>
              <h2 className="font-display text-3xl font-bold text-espresso">Tavsiya Etilgan</h2>
            </div>
            <Link to="/products" className="text-sm text-espresso/60 hover:text-amber transition-colors font-medium">
              Barchasini ko'rish →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-sand/40 rounded-2xl h-72 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featured.map((product, i) => (
                <div key={product.id} className="fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-espresso text-cream/60 py-10 text-center text-sm">
        <p className="font-display text-cream text-xl font-bold mb-2">Uz<span className="text-amber">Shop</span></p>
        <p>© 2024 UzShop. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  )
}
