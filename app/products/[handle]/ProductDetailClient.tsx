'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Product, ProductVariant } from '@/lib/types'
import { formatPrice } from '@/lib/shopify'
import { useCart } from '@/lib/context/CartContext'
import Stars from '@/components/Stars'

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem, openCart } = useCart()
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () => Object.fromEntries(product.options.map((o) => [o.name, o.values[0]]))
  )
  const [selectedImage, setSelectedImage] = useState(0)
  const [added, setAdded] = useState(false)

  const selectedVariant: ProductVariant | undefined = product.variants.find((v) =>
    v.selectedOptions.every((opt) => selectedOptions[opt.name] === opt.value)
  )

  const handleAddToCart = () => {
    if (!selectedVariant || !selectedVariant.availableForSale) return
    addItem(product, selectedVariant)
    setAdded(true)
    setTimeout(() => { setAdded(false); openCart() }, 800)
  }

  const isAvailable = selectedVariant?.availableForSale ?? false

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
      <div className="mb-6">
        <Link href="/products" className="text-[12px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">← Volver al shop</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
        {/* Images */}
        <div className="space-y-3">
          <div className="relative aspect-square bg-[var(--bg-card)] overflow-hidden rounded-[var(--radius)]">
            {product.images[selectedImage] ? (
              <Image src={product.images[selectedImage].url} alt={product.images[selectedImage].altText ?? product.title}
                fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-8 sm:p-14" priority />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center"><span className="text-[11px] text-[var(--fg-subtle)]">Sin imagen</span></div>
            )}
            <span className="absolute top-4 left-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] bg-[var(--fg)] px-3 py-1.5 rounded-[var(--radius)]">Limited</span>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 flex-shrink-0 overflow-hidden bg-[var(--bg-card)] rounded-[var(--radius)] transition-all cursor-pointer ${
                    selectedImage === i ? 'ring-2 ring-[var(--accent)]' : 'opacity-40 hover:opacity-70'}`}>
                  <Image src={img.url} alt={img.altText ?? `${product.title} ${i + 1}`} fill sizes="80px" className="object-contain p-2" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6 lg:pt-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Whoopstraps — SS26</p>
            <h1 className="font-serif leading-[1.1] tracking-[-0.02em] text-[var(--fg)] mb-4" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>
              {product.title}
            </h1>
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-[32px] tracking-[-0.01em] text-[var(--fg)]">
                {formatPrice(selectedVariant?.price ?? product.priceRange.minVariantPrice)}
              </span>
              {selectedVariant?.compareAtPrice && parseFloat(selectedVariant.compareAtPrice.amount) > parseFloat(selectedVariant.price.amount) && (
                <span className="text-[16px] text-[var(--fg-subtle)] line-through">{formatPrice(selectedVariant.compareAtPrice)}</span>
              )}
            </div>
          </div>

          <Stars rating="4.9" count="23" />

          {product.options.filter((opt) => !(opt.values.length === 1 && opt.values[0] === 'Default Title')).map((option) => (
            <div key={option.name}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--fg-muted)] mb-3">
                {option.name}
                {selectedOptions[option.name] && <span className="ml-2 normal-case tracking-normal font-normal text-[var(--fg)]">— {selectedOptions[option.name]}</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                {option.values.map((value) => {
                  const available = product.variants.some((v) => v.availableForSale && v.selectedOptions.some((o) => o.name === option.name && o.value === value))
                  const isSelected = selectedOptions[option.name] === value
                  return (
                    <button key={value}
                      onClick={() => setSelectedOptions((prev) => ({ ...prev, [option.name]: value }))}
                      disabled={!available}
                      className={`px-5 py-2.5 text-[12px] font-medium border rounded-[var(--radius)] transition-colors cursor-pointer ${
                        isSelected ? 'bg-[var(--fg)] text-white border-[var(--fg)]'
                          : available ? 'bg-transparent text-[var(--fg-muted)] border-[var(--border)] hover:border-[var(--fg-muted)] hover:text-[var(--fg)]'
                          : 'bg-transparent text-[var(--fg-subtle)] border-[var(--border)] cursor-not-allowed line-through'
                      }`}>
                      {value}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          <button onClick={handleAddToCart} disabled={!isAvailable || added}
            className={`w-full py-4 text-[13px] font-semibold rounded-[var(--radius)] transition-all cursor-pointer ${
              added ? 'bg-[var(--accent)]/20 text-[var(--accent)] cursor-default'
                : isAvailable ? 'bg-[var(--fg)] text-white hover:opacity-80'
                : 'bg-[var(--border)] text-[var(--fg-subtle)] cursor-not-allowed'
            }`}>
            {added ? '✓ Añadido al carrito' : isAvailable ? 'Añadir al carrito' : 'Agotado'}
          </button>

          {product.description && (
            <div className="border-t border-[var(--border)] pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--fg-subtle)] mb-3">Descripción</p>
              {product.descriptionHtml ? (
                <div className="text-[13px] text-[var(--fg-muted)] leading-[1.9]" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
              ) : (
                <p className="text-[13px] text-[var(--fg-muted)] leading-[1.9]">{product.description}</p>
              )}
            </div>
          )}

          <div className="border-t border-[var(--border)] pt-5 space-y-2.5">
            {['Compatible con WHOOP 4.0 & 5.0', 'Material premium', 'Edición limitada', 'Envío España y Europa'].map((d) => (
              <div key={d} className="flex items-center gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                <span className="text-[12px] text-[var(--fg-muted)]">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
