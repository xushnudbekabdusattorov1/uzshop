import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

export default function Navbar() {
  const { totalItems } = useCart()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-sand">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        
        {/* Logo */}
        <Link to="/" className="font-display text-2xl font-bold text-espresso tracking-tight">
          Uz<span className="text-amber">Shop</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {[['/', 'Bosh sahifa'], ['/products', 'Mahsulotlar']].map(([path, label]) => (
            <Link
              key={path}
              to={path}
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive(path) ? 'text-amber border-b-2 border-amber pb-0.5' : 'text-espresso/70 hover:text-espresso'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative group">
          <div className="flex items-center gap-2 bg-espresso text-cream px-4 py-2 rounded-full text-sm font-medium
            transition-all duration-200 group-hover:bg-amber">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Savat</span>
            {totalItems > 0 && (
              <span className="bg-amber group-hover:bg-cream group-hover:text-espresso text-cream text-xs
                w-5 h-5 rounded-full flex items-center justify-center font-bold transition-colors">
                {totalItems}
              </span>
            )}
          </div>
        </Link>
      </div>
    </nav>
  )
}
