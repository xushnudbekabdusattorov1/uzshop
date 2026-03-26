import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function Cart() {
  const { cart, removeItem, updateQty, clearCart, totalPrice } = useCart()
  const [ordered, setOrdered] = useState(false)

  const handleOrder = () => {
    setOrdered(true)
    clearCart()
  }

  if (ordered) return (
    <div className="pt-24 min-h-screen flex items-center justify-center">
      <div className="text-center fade-up">
        <div className="text-7xl mb-6">🎉</div>
        <h2 className="font-display text-3xl font-bold text-espresso mb-3">Buyurtma qabul qilindi!</h2>
        <p className="text-espresso/60 mb-8">Tez orada siz bilan bog'lanamiz.</p>
        <Link to="/products"
          className="bg-amber text-white px-8 py-3.5 rounded-full font-medium hover:bg-espresso transition-colors">
          Xarid qilishda davom etish
        </Link>
      </div>
    </div>
  )

  if (cart.length === 0) return (
    <div className="pt-24 min-h-screen flex items-center justify-center">
      <div className="text-center fade-up">
        <div className="text-7xl mb-6">🛒</div>
        <h2 className="font-display text-3xl font-bold text-espresso mb-3">Savat bo'sh</h2>
        <p className="text-espresso/60 mb-8">Hali hech narsa qo'shilmagan.</p>
        <Link to="/products"
          className="bg-amber text-white px-8 py-3.5 rounded-full font-medium hover:bg-espresso transition-colors">
          Xarid qilishni boshlash
        </Link>
      </div>
    </div>
  )

  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-12">

        <div className="mb-8 fade-up">
          <p className="text-amber text-sm font-medium uppercase tracking-widest mb-1">Buyurtma</p>
          <h1 className="font-display text-4xl font-bold text-espresso">Savatingiz</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Items */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item, i) => (
              <div key={item.id}
                className="bg-white rounded-2xl border border-sand p-5 flex gap-5 items-center fade-up card-hover"
                style={{ animationDelay: `${i * 0.07}s` }}>

                <div className="bg-sand/30 rounded-xl w-20 h-20 flex-shrink-0 flex items-center justify-center">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-espresso text-sm line-clamp-2 mb-1">
                    {item.title}
                  </p>
                  <p className="text-amber font-bold">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}
                    className="w-8 h-8 rounded-full border border-sand flex items-center justify-center
                      hover:border-amber hover:text-amber transition-colors text-espresso font-bold text-lg leading-none">
                    −
                  </button>
                  <span className="w-8 text-center font-bold text-espresso">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-8 h-8 rounded-full border border-sand flex items-center justify-center
                      hover:border-amber hover:text-amber transition-colors text-espresso font-bold text-lg leading-none">
                    +
                  </button>
                </div>

                <div className="flex-shrink-0 text-right">
                  <p className="font-bold font-display text-espresso">${(item.price * item.qty).toFixed(2)}</p>
                  <button onClick={() => removeItem(item.id)}
                    className="text-xs text-red-400 hover:text-red-600 transition-colors mt-1">
                    O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="fade-up">
            <div className="bg-espresso rounded-2xl p-6 sticky top-24">
              <h2 className="font-display text-xl font-bold text-cream mb-6">Jami</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-cream/70 text-sm">
                  <span>Mahsulotlar</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-cream/70 text-sm">
                  <span>Yetkazib berish</span>
                  <span className="text-green-400">Bepul</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between text-cream font-bold">
                  <span>Umumiy</span>
                  <span className="font-display text-xl text-amber">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleOrder}
                className="w-full bg-amber text-white py-4 rounded-full font-semibold
                  hover:bg-white hover:text-espresso transition-all duration-300 text-sm"
              >
                Buyurtma berish →
              </button>

              <Link to="/products"
                className="block text-center text-cream/50 hover:text-cream text-xs mt-4 transition-colors">
                ← Xaridni davom ettirish
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
