import type { Metadata } from 'next'
import { getProducts } from '@/lib/shopify'
import ProductCard from '@/components/ProductCard'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Todas las correas custom para WHOOP. Diseños exclusivos, ediciones limitadas.',
}

export default async function ProductsPage() {
  const products = await getProducts(24).catch(() => [])

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="border-b border-[var(--border)] px-4 sm:px-8 py-12">
        <div className="max-w-7xl mx-auto flex items-baseline justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">Catálogo</p>
            <h1 className="font-serif text-[42px] sm:text-[56px] tracking-[-0.02em] text-[var(--fg)]">Shop</h1>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--fg-subtle)]">Drop 01 — SS26</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 gap-4 text-center">
            <p className="font-serif text-[28px] text-[var(--fg-subtle)]">Próximamente</p>
            <p className="text-[13px] text-[var(--fg-muted)] max-w-xs leading-[1.8]">El drop está en camino. Vuelve pronto.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 60}>
                <ProductCard product={product} priority={i < 4} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
