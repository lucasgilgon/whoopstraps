import { notFound } from 'next/navigation'
import { getProduct } from '@/lib/shopify'
import ProductDetailClient from './ProductDetailClient'

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProduct(handle).catch(() => null)

  if (!product) notFound()

  return <ProductDetailClient product={product} />
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProduct(handle).catch(() => null)

  if (!product) return {}

  return {
    title: product.seo?.title || product.title,
    description:
      product.seo?.description || product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      images: product.images[0]
        ? [
            {
              url: product.images[0].url,
              alt: product.images[0].altText ?? product.title,
            },
          ]
        : [],
    },
  }
}
