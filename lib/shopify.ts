import {
  Product,
  ProductVariant,
  ShopifyImage,
  Checkout,
  CheckoutLineItem,
} from './types'

const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN!
const SHOPIFY_STOREFRONT_ACCESS_TOKEN =
  process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!
const API_VERSION = '2024-10'

const endpoint = `https://${SHOPIFY_STORE_DOMAIN}/api/${API_VERSION}/graphql.json`

async function shopifyFetch<T>({
  query,
  variables,
  cache = 'no-store',
  tags,
}: {
  query: string
  variables?: Record<string, unknown>
  cache?: RequestCache
  tags?: string[]
}): Promise<T> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    cache,
    next: tags ? { tags } : undefined,
  })

  if (!res.ok) {
    throw new Error(`Shopify fetch error: ${res.status} ${res.statusText}`)
  }

  const json = await res.json()

  if (json.errors) {
    throw new Error(json.errors[0]?.message ?? 'Shopify GraphQL error')
  }

  return json.data as T
}

// ─── Fragments ───────────────────────────────────────────────────────────────

const IMAGE_FRAGMENT = `
  url
  altText
  width
  height
`

const MONEY_FRAGMENT = `
  amount
  currencyCode
`

const VARIANT_FRAGMENT = `
  id
  title
  availableForSale
  quantityAvailable
  price { ${MONEY_FRAGMENT} }
  compareAtPrice { ${MONEY_FRAGMENT} }
  selectedOptions { name value }
  image { ${IMAGE_FRAGMENT} }
`

const PRODUCT_FRAGMENT = `
  id
  title
  handle
  description
  descriptionHtml
  tags
  priceRange {
    minVariantPrice { ${MONEY_FRAGMENT} }
    maxVariantPrice { ${MONEY_FRAGMENT} }
  }
  compareAtPriceRange {
    minVariantPrice { ${MONEY_FRAGMENT} }
  }
  images(first: 10) {
    edges { node { ${IMAGE_FRAGMENT} } }
  }
  options { name values }
  variants(first: 50) {
    edges { node { ${VARIANT_FRAGMENT} } }
  }
  seo { title description }
`

// ─── Helpers ─────────────────────────────────────────────────────────────────

function normalizeProduct(raw: Record<string, unknown>): Product {
  return {
    ...(raw as Omit<Product, 'images' | 'variants'>),
    images: ((raw.images as { edges: { node: ShopifyImage }[] }).edges ?? []).map(
      (e) => e.node
    ),
    variants: (
      (raw.variants as { edges: { node: ProductVariant }[] }).edges ?? []
    ).map((e) => e.node),
  }
}

// ─── Queries ─────────────────────────────────────────────────────────────────

export async function getProducts(first = 24): Promise<Product[]> {
  const data = await shopifyFetch<{
    products: { edges: { node: Record<string, unknown> }[] }
  }>({
    query: `
      query GetProducts($first: Int!) {
        products(first: $first, sortKey: CREATED_AT, reverse: true) {
          edges { node { ${PRODUCT_FRAGMENT} } }
        }
      }
    `,
    variables: { first },
    tags: ['products'],
  })

  return data.products.edges.map((e) => normalizeProduct(e.node))
}

export async function getProduct(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<{
    product: Record<string, unknown> | null
  }>({
    query: `
      query GetProduct($handle: String!) {
        product(handle: $handle) { ${PRODUCT_FRAGMENT} }
      }
    `,
    variables: { handle },
    tags: [`product-${handle}`],
  })

  if (!data.product) return null
  return normalizeProduct(data.product)
}

// ─── Checkout ─────────────────────────────────────────────────────────────────

export async function createCheckout(
  lineItems: CheckoutLineItem[]
): Promise<Checkout> {
  const data = await shopifyFetch<{
    checkoutCreate: {
      checkout: Checkout
      checkoutUserErrors: { field: string[]; message: string }[]
    }
  }>({
    query: `
      mutation CheckoutCreate($input: CheckoutCreateInput!) {
        checkoutCreate(input: $input) {
          checkout {
            id
            webUrl
            totalPrice { ${MONEY_FRAGMENT} }
          }
          checkoutUserErrors { field message }
        }
      }
    `,
    variables: {
      input: {
        lineItems: lineItems.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
        })),
      },
    },
    cache: 'no-store',
  })

  const { checkout, checkoutUserErrors } = data.checkoutCreate

  if (checkoutUserErrors.length > 0) {
    throw new Error(checkoutUserErrors[0].message)
  }

  return checkout
}

// ─── Formatters ──────────────────────────────────────────────────────────────

export function formatPrice(money: { amount: string; currencyCode: string }) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: money.currencyCode,
    minimumFractionDigits: 0,
  }).format(parseFloat(money.amount))
}
