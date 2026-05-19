import Link from 'next/link'
import Image from 'next/image'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 hover:opacity-60 transition-opacity cursor-pointer">
      <Image
        src="/logos/monogram-gold.png"
        alt=""
        width={88}
        height={88}
        className="h-[22px] w-auto"
        priority
      />
      <span className="font-serif text-[20px] text-[var(--fg)] tracking-[-0.02em] leading-none">
        Whoopstraps
      </span>
    </Link>
  )
}
