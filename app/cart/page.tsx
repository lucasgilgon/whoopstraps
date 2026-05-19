'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import { createCheckout, formatPrice } from '@/lib/shopify'
import { useState } from 'react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice, currencyCode } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="border-b border-[var(--border)] px-4 sm:px-8 py-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">Tu selección</p>
          <h1 className="font-serif text-[42px] sm:text-[52px] tracking-[-0.02em] text-[var(--fg)]">Carrito</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-5 text-center">
            <p className="font-serif text-[28px] text-[var(--fg-subtle)]">Vacío por ahora.</p>
            <Link href="/products" className="inline-flex items-center justify-center bg-[var(--fg)] text-white text-[13px] font-semibold px-8 py-4 rounded-[var(--radius)] hover:opacity-80 transition-opacity cursor-pointer">
              Ir al shop →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {items.map((item) => {
                const img = item.variant.image ?? item.product.images[0]
                return (
                  <div key={item.variantId} className="flex gap-5 pb-6 border-b border-[var(--border)]">
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 bg-[var(--bg-card)] overflow-hidden rounded-[var(--radius)]">
                      {img && <Image src={img.url} alt={img.altText ?? item.product.title} fill sizes="128px" className="object-contain p-3" />}
                    </div>
                    <div className="flex flex-col flex-1 gap-1.5">
                      <div className="flex justify-between items-start gap-2">
                        <Link href={`/products/${item.product.handle}`} className="text-[13px] font-semibold text-[var(--fg)] hover:opacity-50 transition-opacity line-clamp-2 cursor-pointer">
                          {item.product.title}
                        </Link>
                        <button onClick={() => removeItem(item.variantId)} className="text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors flex-shrink-0 cursor-pointer" aria-label={`Eliminar ${item.product.title}`}>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                      {item.variant.title !== 'Default Title' && <p className="text-[11px] text-[var(--fg-muted)]">{item.variant.title}</p>}
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center border border-[var(--border)] rounded-[var(--radius)]">
                          <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="px-3.5 py-2 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">−</button>
                          <span className="px-3 text-[12px] font-semibold text-[var(--fg)] min-w-[2rem] text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="px-3.5 py-2 text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">+</button>
                        </div>
                        <span className="font-serif text-[16px] text-[var(--fg)]">{formatPrice(item.variant.price)}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white border border-[var(--border)] p-6 space-y-5 sticky top-[72px] rounded-[var(--radius)]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-[var(--fg-subtle)]">Resumen</p>
                <div className="space-y-3">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[var(--fg-muted)]">Subtotal</span>
                    <span className="font-semibold text-[var(--fg)]">{formattedTotal}</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[var(--fg-muted)]">Envío</span>
                    <span className="text-[var(--fg-muted)]">Al finalizar</span>
                  </div>
                </div>
                <div className="border-t border-[var(--border)] pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] font-semibold text-[var(--fg-muted)]">Total</span>
                    <span className="font-serif text-[26px] text-[var(--fg)]">{formattedTotal}</span>
                  </div>
                </div>
                {error && <p className="text-[12px] text-red-600">{error}</p>}
                <button onClick={handleCheckout} disabled={loading}
                  className="w-full bg-[var(--fg)] text-white text-[13px] font-semibold py-4 rounded-[var(--radius)] hover:opacity-80 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
                  {loading ? 'Un momento…' : 'Finalizar compra →'}
                </button>
                <Link href="/products" className="block text-center text-[12px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">
                  ← Seguir comprando
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
