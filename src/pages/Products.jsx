import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"]
const CATEGORY_UZ = {
  all: "Barchasi",
  electronics: "Elektronika",
  jewelery: "Zargarlik",
  "men's clothing": "Erkaklar",
  "women's clothing": "Ayollar"
}

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  const activeCategory = searchParams.get('category') || 'all'

  useEffect(() => {
    setLoading(true)
    const url = activeCategory === 'all'
      ? 'https://fakestoreapi.com/products'
      : `https://fakestoreapi.com/products/category/${encodeURIComponent(activeCategory)}`
    fetch(url)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
  }, [activeCategory])

  const filtered = products
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return b.rating.rate - a.rating.rate
      return 0
    })

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-6xl mx-auto px-6 pb-20">

        {/* Header */}
        <div className="mb-8 fade-up">
          <p className="text-amber text-sm font-medium uppercase tracking-widest mb-1">Katalog</p>
          <h1 className="font-display text-4xl font-bold text-espresso">Mahsulotlar</h1>
        </div>

        {/* Filters bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso/40"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Mahsulot qidirish..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-sand bg-white
                focus:outline-none focus:border-amber text-espresso text-sm"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-5 py-3 rounded-full border border-sand bg-white text-espresso text-sm
              focus:outline-none focus:border-amber cursor-pointer"
          >
            <option value="default">Saralash</option>
            <option value="price-asc">Narx: arzondan qimmatga</option>
            <option value="price-desc">Narx: qimmatdan arzonga</option>
            <option value="rating">Reyting bo'yicha</option>
          </select>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSearchParams(cat === 'all' ? {} : { category: cat })}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-espresso text-cream'
                  : 'bg-white border border-sand text-espresso/70 hover:border-amber hover:text-amber'
              }`}
            >
              {CATEGORY_UZ[cat]}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-sm text-espresso/50 mb-6">{filtered.length} ta mahsulot topildi</p>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-sand/40 rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-espresso/40">
            <div className="text-5xl mb-4">🔍</div>
            <p className="font-display text-xl">Mahsulot topilmadi</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <div key={product.id} className="fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
