export type Money = {
  amount: string
  currencyCode: string
}

export type ShopifyImage = {
  url: string
  altText: string | null
  width?: number
  height?: number
}

export type ProductOption = {
  name: string
  values: string[]
}

export type SelectedOption = {
  name: string
  value: string
}

export type ProductVariant = {
  id: string
  title: string
  price: Money
  compareAtPrice: Money | null
  availableForSale: boolean
  quantityAvailable: number
  selectedOptions: SelectedOption[]
  image?: ShopifyImage
}

export type Product = {
  id: string
  title: string
  handle: string
  description: string
  descriptionHtml: string
  priceRange: {
    minVariantPrice: Money
    maxVariantPrice: Money
  }
  compareAtPriceRange: {
    minVariantPrice: Money
  }
  images: ShopifyImage[]
  variants: ProductVariant[]
  options: ProductOption[]
  tags: string[]
  seo: {
    title: string
    description: string
  }
}

export type CartItem = {
  variantId: string
  quantity: number
  product: Product
  variant: ProductVariant
}

export type CheckoutLineItem = {
  variantId: string
  quantity: number
}

export type Checkout = {
  id: string
  webUrl: string
  totalPrice: Money
}
