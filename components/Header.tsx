'use client'

import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import CartDrawer from './Cart'
import Logo from './Logo'

export default function Header() {
  const { totalItems, toggleCart } = useCart()

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-[60px] px-4 sm:px-8">
          <Logo />
          <nav className="hidden sm:flex items-center gap-8">
            <Link href="/products" className="text-[13px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">Shop</Link>
            <Link href="/#about" className="text-[13px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">About</Link>
          </nav>
          <button onClick={toggleCart} className="relative text-[var(--fg)] hover:opacity-50 transition-opacity cursor-pointer" aria-label="Abrir carrito">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-[22px] h-[22px]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 w-[18px] h-[18px] bg-[var(--accent)] text-white text-[9px] font-bold flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>
      <CartDrawer />
    </>
  )
}
