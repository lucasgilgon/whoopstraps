'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import { createCheckout } from '@/lib/shopify'
import { formatPrice } from '@/lib/shopify'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, currencyCode, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape' && isOpen) closeCart() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, closeCart])

  const handleCheckout = async () => {
    if (items.length === 0) return
    setLoading(true)
    setError(null)
    try {
      const checkout = await createCheckout(items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })))
      clearCart()
      window.location.href = checkout.webUrl
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No pudimos procesar tu pedido. Inténtalo de nuevo.')
      setLoading(false)
    }
  }

  const formattedTotal = new Intl.NumberFormat('es-ES', {
    style: 'currency', currency: currencyCode, minimumFractionDigits: 0,
  }).format(totalPrice)

  return (
    <>
      <div ref={overlayRef} onClick={closeCart}
        className={`fixed inset-0 z-50 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden="true" />

      <div role="dialog" aria-modal="true" aria-labelledby="cart-title"
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[var(--bg)] border-l border-[var(--border)] flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border)]">
          <h2 id="cart-title" className="text-[14px] font-semibold text-[var(--fg)]">Carrito ({items.length})</h2>
          <button onClick={closeCart} className="text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors cursor-pointer" aria-label="Cerrar carrito">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <p className="text-[14px] font-medium text-[var(--fg-subtle)]">Tu carrito está vacío</p>
              <Link href="/products" onClick={closeCart} className="text-[13px] font-semibold text-[var(--accent)] hover:underline underline-offset-4 cursor-pointer">
                Ir al shop →
              </Link>
            </div>
          ) : items.map((item) => {
            const img = item.variant.image ?? item.product.images[0]
            return (
              <div key={item.variantId} className="flex gap-4">
                <div className="relative w-20 h-20 flex-shrink-0 bg-[var(--bg-card)] overflow-hidden rounded-[var(--radius)]">
                  {img && <Image src={img.url} alt={img.altText ?? item.product.title} fill sizes="80px" className="object-contain p-2" />}
                </div>
                <div className="flex flex-col flex-1 gap-1">
                  <div className="flex justify-between">
                    <p className="text-[12px] font-semibold text-[var(--fg)] line-clamp-2 flex-1 mr-2">{item.product.title}</p>
                    <button onClick={() => removeItem(item.variantId)} className="text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors cursor-pointer" aria-label={`Eliminar ${item.product.title}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                  {item.variant.title !== 'Default Title' && <p className="text-[11px] text-[var(--fg-muted)]">{item.variant.title}</p>}
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="flex items-center border border-[var(--border)] rounded-[var(--radius)]">
                      <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="px-3.5 py-2 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">−</button>
                      <span className="px-3 text-[12px] font-semibold text-[var(--fg)] min-w-[2rem] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="px-3.5 py-2 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">+</button>
                    </div>
                    <span className="font-serif text-[15px] text-[var(--fg)]">{formatPrice(item.variant.price)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[var(--border)] px-6 py-6 space-y-4 bg-white">
            {error && <p className="text-[12px] text-red-600">{error}</p>}
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[var(--fg-muted)]">Total</span>
              <span className="font-serif text-[24px] text-[var(--fg)]">{formattedTotal}</span>
            </div>
            <p className="text-[11px] text-[var(--fg-subtle)]">Envío calculado al finalizar.</p>
            <button onClick={handleCheckout} disabled={loading}
              className="w-full bg-[var(--fg)] text-white text-[13px] font-semibold py-4 rounded-[var(--radius)] hover:opacity-80 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
              {loading ? 'Un momento…' : 'Finalizar compra →'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
