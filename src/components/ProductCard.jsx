import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <Link to={`/products/${product.id}`} className="block group card-hover">
      <div className="bg-white rounded-2xl overflow-hidden border border-sand/60">
        
        {/* Image */}
        <div className="relative bg-sand/30 h-56 flex items-center justify-center p-6 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="h-44 w-full object-contain transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 bg-cream/80 backdrop-blur-sm text-xs font-medium text-espresso/60
            px-2 py-1 rounded-full capitalize">
            {product.category.split("'")[0]}
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <p className="text-xs text-espresso/50 uppercase tracking-widest mb-1 font-medium">
            {product.category}
          </p>
          <h3 className="font-display text-espresso text-base font-semibold line-clamp-2 mb-3 leading-snug">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3.5 h-3.5 ${i < Math.round(product.rating.rate) ? 'text-amber' : 'text-sand'}`}
                  fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-espresso/50">({product.rating.count})</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-bold text-espresso">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAdd}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                added
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber text-white hover:bg-espresso'
              }`}
            >
              {added ? '✓ Qo\'shildi' : '+ Savat'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
