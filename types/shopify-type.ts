export type Product = {
  id: string
  title: string
  handle: string
  featuredImage: {
    url: string
    altText: string
  }
  priceRange: {
    minVariantPrice: {
      amount: string
      currencyCode: string
    }
  }
  variants: {
    edges: {
      node: {
        id: string
      }
    }[]
  }
  productType: string
}

export type ProductNode = {
  node: Product
}