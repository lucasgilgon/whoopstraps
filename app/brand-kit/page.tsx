import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Brand Kit — Whoopstraps SS26',
  robots: { index: false, follow: false },
}

const PAGES = [
  { n: '01', slug: 'cover', title: 'Cover' },
  { n: '02', slug: 'manifiesto', title: 'Manifiesto' },
  { n: '03', slug: 'logotipo', title: 'Logotipo & Wordmark' },
  { n: '04', slug: 'paleta', title: 'Paleta de Color' },
  { n: '05', slug: 'tipografia', title: 'Tipografía' },
  { n: '06', slug: 'voz-tono', title: 'Voz y Tono' },
  { n: '07', slug: 'mensajes', title: 'Mensajes Clave' },
  { n: '08', slug: 'producto', title: 'Dirección de Producto' },
  { n: '09', slug: 'prints', title: 'Prints & Motivos' },
  { n: '10', slug: 'pilares', title: 'Pilares de Confianza' },
  { n: '11', slug: 'social', title: 'Social & Ecommerce' },
  { n: '12', slug: 'contacto', title: 'Contacto' },
]

const file = (p: typeof PAGES[number]) => `/brand-kit/${p.n}-${p.slug}.png`

export default function BrandKitPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
      <header className="flex items-end justify-between border-b border-[var(--border)] pb-8 mb-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">
            Drop 01 · SS26
          </p>
          <h1 className="font-serif text-[var(--fg)] leading-none" style={{ fontSize: 'clamp(40px, 5vw, 64px)', letterSpacing: '-0.02em' }}>
            Brand Kit
          </h1>
          <p className="text-[13px] text-[var(--fg-muted)] mt-3">
            12 páginas · 3200×2000 px · PNG retina
          </p>
        </div>
        <a
          href="/brand-kit/01-cover.png"
          download
          className="hidden sm:inline-flex items-center bg-[var(--fg)] text-white text-[12px] font-semibold px-6 py-3 rounded-[var(--radius)] hover:opacity-80 transition-opacity"
        >
          Descargar portada →
        </a>
      </header>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PAGES.map((p) => (
          <li key={p.slug} className="group">
            <a
              href={file(p)}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden"
            >
              {/* 16:10 aspect ratio matching the source */}
              <div className="relative w-full" style={{ aspectRatio: '1600 / 1000' }}>
                <img
                  src={file(p)}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </a>
            <div className="flex items-center justify-between mt-3 px-1">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
                  {p.n} / 12
                </p>
                <p className="font-serif text-[22px] text-[var(--fg)] leading-tight mt-1" style={{ letterSpacing: '-0.02em' }}>
                  {p.title}
                </p>
              </div>
              <a
                href={file(p)}
                download
                className="text-[11px] font-semibold text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors uppercase tracking-[0.2em]"
                aria-label={`Descargar ${p.title}`}
              >
                Descargar ↓
              </a>
            </div>
          </li>
        ))}
      </ul>

      <footer className="border-t border-[var(--border)] mt-16 pt-8 flex items-center justify-between">
        <p className="text-[12px] text-[var(--fg-muted)]">
          Fuente: <code className="font-mono text-[11px]">brand-kit.html</code> · Export via Playwright · 2×
        </p>
        <div className="flex gap-3">
          {PAGES.map((p) => (
            <a
              key={p.slug}
              href={file(p)}
              download
              className="text-[10px] font-semibold text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors"
              title={`${p.n} ${p.title}`}
            >
              {p.n}
            </a>
          ))}
        </div>
      </footer>
    </div>
  )
}
