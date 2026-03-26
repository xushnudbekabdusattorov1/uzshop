import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(r => r.json())
      .then(data => { setProduct(data); setLoading(false) })
  }, [id])

  const handleAdd = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return (
    <div className="pt-24 min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-sand border-t-amber rounded-full animate-spin" />
    </div>
  )

  if (!product) return (
    <div className="pt-24 min-h-screen flex items-center justify-center text-espresso/50">
      Mahsulot topilmadi
    </div>
  )

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-espresso/50 mb-10">
          <Link to="/" className="hover:text-amber transition-colors">Bosh sahifa</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-amber transition-colors">Mahsulotlar</Link>
          <span>/</span>
          <span className="text-espresso truncate max-w-xs">{product.title}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-16 items-start fade-up">

          {/* Image */}
          <div className="bg-white rounded-3xl border border-sand p-10 flex items-center justify-center h-96 sticky top-24">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-72 w-full object-contain"
            />
          </div>

          {/* Info */}
          <div>
            <span className="inline-block bg-sand text-espresso/70 text-xs font-medium uppercase tracking-widest
              px-3 py-1.5 rounded-full mb-4 capitalize">
              {product.category}
            </span>

            <h1 className="font-display text-3xl font-bold text-espresso leading-snug mb-6">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-5 h-5 ${i < Math.round(product.rating.rate) ? 'text-amber' : 'text-sand'}`}
                    fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-espresso">{product.rating.rate}</span>
              <span className="text-sm text-espresso/50">({product.rating.count} ta sharh)</span>
            </div>

            <p className="text-espresso/70 leading-relaxed mb-8 text-sm">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-display text-4xl font-bold text-espresso">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-espresso/40 text-sm line-through">
                ${(product.price * 1.2).toFixed(2)}
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                −20%
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 py-4 rounded-full font-semibold text-sm transition-all duration-300 ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-amber text-white hover:bg-espresso'
                }`}
              >
                {added ? '✓ Savatga qo\'shildi!' : 'Savatga qo\'shish'}
              </button>
              <Link
                to="/cart"
                className="px-6 py-4 rounded-full border-2 border-espresso text-espresso font-semibold text-sm
                  hover:bg-espresso hover:text-cream transition-all duration-300"
              >
                Savatga o'tish
              </Link>
            </div>

            {/* Features */}
            <div className="mt-8 pt-8 border-t border-sand grid grid-cols-3 gap-4">
              {[['🚀', 'Tez yetkazish', '1-3 kun'], ['🔒', 'Xavfsiz to\'lov', '100% kafolat'], ['↩️', 'Qaytarish', '30 kun']].map(([icon, title, sub]) => (
                <div key={title} className="text-center">
                  <div className="text-2xl mb-1">{icon}</div>
                  <div className="text-xs font-semibold text-espresso">{title}</div>
                  <div className="text-xs text-espresso/50">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
