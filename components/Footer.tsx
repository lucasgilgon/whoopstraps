import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div>
            <Logo />
            <p className="mt-4 text-[13px] text-[var(--fg-muted)] leading-[1.8] max-w-xs">
              Correas custom para WHOOP. Diseñadas para quienes no se conforman.
            </p>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--fg-subtle)] mb-5">Shop</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">Todos los productos</Link></li>
              <li><Link href="/products" className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">Drop 01</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--fg-subtle)] mb-5">Info</h3>
            <ul className="space-y-3">
              <li><a href="mailto:hello@whoopstraps.com" className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">hello@whoopstraps.com</a></li>
              <li><Link href="/#about" className="text-[13px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer">Sobre nosotros</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-[var(--fg-subtle)]">© {new Date().getFullYear()} Whoopstraps</p>
          <p className="text-[11px] text-[var(--fg-subtle)]">Not affiliated with WHOOP, Inc.</p>
        </div>
      </div>
    </footer>
  )
}
