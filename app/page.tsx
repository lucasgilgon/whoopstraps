import Link from 'next/link'
import Image from 'next/image'
import { getProducts } from '@/lib/shopify'
import ProductCard from '@/components/ProductCard'
import ScrollReveal from '@/components/ScrollReveal'
import Stars from '@/components/Stars'

const TICKER = ['WHOOP 4.0 & 5.0', 'Premium Materials', 'Drop 01', 'Edición Limitada', 'España & Europa', 'SS26']

const PRINTS = [
  {
    slug: 'surf-series',
    name: 'Surf Series',
    copy: 'Nueve surfistas en fila india, dibujados a mano sobre tejido técnico negro.',
    image: '/brand-kit-photos/print-surfers.png',
    price: '€69',
    drop: 'Drop 01 · SS26',
  },
  {
    slug: 'flavor',
    name: 'Flavor',
    copy: 'Tipografía manuscrita sobre correa óptica. Una frase. Cero ruido.',
    image: '/brand-kit-photos/print-flavor.png',
    price: '€69',
    drop: 'Drop 01 · SS26',
  },
]

export default async function HomePage() {
  const products = await getProducts(8).catch(() => [])
  const featured = products.slice(0, 4)

  return (
    <>
      {/* ── HERO ───────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] min-h-[calc(100vh-60px)]">
        {/* Photo */}
        <div className="relative bg-[var(--bg-card)] min-h-[70vw] lg:min-h-0 order-1 overflow-hidden">
          <Image
            src="/brand-kit-photos/hero-wrist.png"
            alt="Whoopstraps — correa Onyx en muñeca"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
            priority
          />
          <span className="absolute top-6 left-6 z-10 text-[9px] font-semibold uppercase tracking-[0.25em] text-white bg-[var(--fg)] px-3 py-1.5 rounded-[var(--radius)]">
            Drop 01 · SS26
          </span>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-12 lg:py-16 order-2 bg-[var(--bg)] border-l border-[var(--border)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)] mb-6">
              Correas custom · WHOOP 4.0 &amp; 5.0
            </p>
            <h1 className="font-serif leading-[1.02] tracking-[-0.03em] text-[var(--fg)] mb-8"
                style={{ fontSize: 'clamp(44px, 5vw, 80px)' }}>
              Correas custom<br />para WHOOP.
            </h1>
            <p className="text-[15px] text-[var(--fg-muted)] leading-[1.9] max-w-[380px] mb-10">
              Diseños exclusivos en ediciones limitadas.
              Tejido técnico, prints ilustrados a mano, montaje impecable.
            </p>
            <Link href="/products"
              className="inline-flex items-center justify-center bg-[var(--fg)] text-white text-[13px] font-semibold px-10 py-4 rounded-[var(--radius)] hover:opacity-80 transition-opacity cursor-pointer">
              Ver colección →
            </Link>
          </div>

          <div className="pt-10 mt-10 border-t border-[var(--border)] grid grid-cols-2 gap-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent)] mb-2">Territorio</p>
              <p className="font-serif text-[18px] text-[var(--fg)]" style={{ letterSpacing: '-0.02em' }}>España &amp; Europa</p>
              <p className="text-[11px] text-[var(--fg-muted)] mt-1">2 — 4 días hábiles</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent)] mb-2">Edición</p>
              <p className="font-serif text-[18px] text-[var(--fg)]" style={{ letterSpacing: '-0.02em' }}>Drop 01 · SS26</p>
              <p className="text-[11px] text-[var(--fg-muted)] mt-1">Limitada y numerada</p>
            </div>
          </div>

          <Stars />
        </div>
      </section>

      {/* ── TRUST ──────────────────────────────────── */}
      <ScrollReveal>
        <div className="border-y border-[var(--border)] bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4">
            {[
              { t: 'Envío rápido', d: '2-4 días · España & Europa' },
              { t: 'Compatible', d: 'WHOOP 4.0 & 5.0' },
              { t: 'Premium', d: 'Materiales de alta calidad' },
              { t: 'Devolución', d: '30 días · Sin preguntas' },
            ].map((item, i) => (
              <div key={item.t} className={`flex flex-col items-center text-center px-4 py-7 gap-2 ${i < 3 ? 'border-r border-[var(--border)]' : ''}`}>
                <p className="text-[12px] font-semibold text-[var(--fg)]">{item.t}</p>
                <p className="text-[11px] text-[var(--fg-muted)]">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ── TICKER ─────────────────────────────────── */}
      <div className="py-3 overflow-hidden border-b border-[var(--border)]" aria-hidden="true">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/10">{item}</span>
              <span className="text-[var(--accent)]/25 text-xs">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED (Shopify) ─────────────────────── */}
      {featured.length > 0 && (
        <section id="featured" className="px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-baseline justify-between mb-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)] mb-2">Colección</p>
                <h2 className="font-serif tracking-[-0.02em] text-[var(--fg)]" style={{ fontSize: 'clamp(30px, 3.4vw, 44px)' }}>Drop 01</h2>
              </div>
              <Link href="/products" className="text-[13px] font-semibold text-[var(--fg-subtle)] hover:text-[var(--fg)] transition-colors cursor-pointer">
                Ver todo →
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 100} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                <ProductCard product={p} priority={i < 2} featured={i === 0} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* ── PRINTS & MOTIVOS ───────────────────────── */}
      <ScrollReveal>
        <section id="prints" className="bg-[var(--bg-card)] py-20 sm:py-28 border-y border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            <div className="flex items-baseline justify-between mb-12 gap-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)] mb-2">Prints &amp; Motivos</p>
                <h2 className="font-serif tracking-[-0.02em] text-[var(--fg)] leading-[1.05]"
                    style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
                  Cada drop<br />estrena una serie.
                </h2>
              </div>
              <p className="hidden sm:block text-[13px] text-[var(--fg-muted)] max-w-[300px] leading-[1.9] text-right">
                Pequeños mundos dibujados a mano, tejidos en la correa. Edición limitada, numerada por serie.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {PRINTS.map((print, i) => (
                <ScrollReveal key={print.slug} delay={i * 120}>
                  <Link href="/products" className="group block">
                    <div className="relative aspect-[4/5] bg-white overflow-hidden">
                      <Image
                        src={print.image}
                        alt={print.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <span className="absolute top-4 left-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] bg-[var(--fg)] px-3 py-1.5 rounded-[var(--radius)]">
                        {print.drop}
                      </span>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-6">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--fg-subtle)] mb-1">
                          {print.name}
                        </p>
                        <p className="font-serif text-[22px] text-[var(--fg)] leading-tight max-w-[420px]" style={{ letterSpacing: '-0.02em' }}>
                          {print.copy}
                        </p>
                      </div>
                      <p className="font-serif text-[22px] text-[var(--fg)] shrink-0" style={{ letterSpacing: '-0.02em' }}>
                        {print.price}
                      </p>
                    </div>
                    <div className="accent-line mt-4" />
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ── MANIFIESTO ─────────────────────────────── */}
      <section id="about" className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] bg-[var(--fg)] text-white">
        <div className="px-8 sm:px-12 lg:px-20 py-20 lg:py-28 flex flex-col justify-between gap-12 min-h-[70vh]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            Manifiesto
          </p>

          <div>
            <h2 className="font-serif leading-[1.02] tracking-[-0.03em] mb-8"
                style={{ fontSize: 'clamp(40px, 5.5vw, 84px)' }}>
              El equipo que<br />llevas <span className="text-[var(--accent)]">dice<br />quién eres.</span>
            </h2>
            <p className="text-[14px] text-white/50 leading-[2] max-w-[460px] mb-10">
              WHOOP mide tu rendimiento. Nosotros lo vestimos.
              Correas premium para quienes no se conforman con lo ordinario.
              Materiales exclusivos, ediciones limitadas, cero ruido.
            </p>
            <Link href="/products" className="inline-flex items-center justify-center border border-white/15 text-white/70 text-[13px] font-semibold px-8 py-4 rounded-[var(--radius)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all cursor-pointer">
              Ver colección →
            </Link>
          </div>

          <p className="font-serif text-[20px] text-white/70" style={{ letterSpacing: '-0.02em' }}>
            — Whoopstraps
          </p>
        </div>

        <div className="relative min-h-[50vh] lg:min-h-0 order-first lg:order-last">
          <Image
            src="/brand-kit-photos/lifestyle-interior.png"
            alt="Whoopstraps — escena cotidiana"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--fg)]/30 to-transparent lg:bg-gradient-to-l" />
        </div>
      </section>
    </>
  )
}
