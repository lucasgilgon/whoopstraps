import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { formatPrice } from '@/lib/shopify'

export default function ProductCard({ product, priority = false, featured = false }: { product: Product; priority?: boolean; featured?: boolean }) {
  const img1 = product.images[0]
  const img2 = product.images[1]
  const price = product.priceRange.minVariantPrice
  const comparePrice = product.compareAtPriceRange?.minVariantPrice
  const isOnSale = comparePrice && parseFloat(comparePrice.amount) > parseFloat(price.amount)
  const imgPad = featured ? 'p-12 sm:p-16' : 'p-6 sm:p-8'

  return (
    <Link href={`/products/${product.handle}`} className="group block h-full cursor-pointer">
      <div className={`relative overflow-hidden bg-[var(--bg-card)] rounded-[var(--radius)] ${featured ? 'aspect-auto h-full min-h-[400px]' : 'aspect-square'}`}>
        {img1 ? (
          <Image src={img1.url} alt={img1.altText ?? product.title} fill
            sizes={featured ? '50vw' : '25vw'}
            className={`object-contain transition-transform duration-500 group-hover:scale-[1.04] ${imgPad} ${img2 ? 'card-img-primary' : ''}`}
            priority={priority} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[11px] text-[var(--fg-subtle)]">Sin imagen</span>
          </div>
        )}
        {img2 && (
          <Image src={img2.url} alt={img2.altText ?? `${product.title} alt`} fill
            sizes={featured ? '50vw' : '25vw'}
            className={`object-contain card-img-secondary group-hover:scale-[1.04] transition-transform duration-500 ${imgPad}`} />
        )}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {isOnSale && <span className="bg-[var(--fg)] text-white text-[9px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-[var(--radius)]">Oferta</span>}
          <span className="bg-[var(--accent)] text-white text-[9px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-[var(--radius)]">Limited</span>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.03] transition-all duration-300 flex items-end justify-center pb-5 pointer-events-none">
          <span className="text-[11px] font-semibold text-[var(--fg)] bg-white/90 backdrop-blur-sm px-5 py-2.5 rounded-[var(--radius)] shadow-sm translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            Ver producto →
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 accent-line" />
      </div>
      <div className="mt-3.5 space-y-1">
        <h3 className={`font-semibold text-[var(--fg)] leading-snug ${featured ? 'text-[15px]' : 'text-[13px]'}`}>{product.title}</h3>
        <div className="flex items-center gap-2">
          <span className={`font-serif text-[var(--fg)] ${featured ? 'text-[20px]' : 'text-[16px]'}`}>{formatPrice(price)}</span>
          {isOnSale && <span className="text-[12px] text-[var(--fg-subtle)] line-through">{formatPrice(comparePrice)}</span>}
        </div>
      </div>
    </Link>
  )
}
