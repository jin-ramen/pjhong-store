import { client } from "@/lib/shopify"
import { allProductsQuery } from "@/lib/queries/products"
import { ProductNode } from "@/types/shopify"

import ProductCard  from "./product-card"

export default async function ProductsPage() {
  const { data, errors } = await client.request(allProductsQuery, {
    variables: { first: 25 }
  })

  const products = data.products.edges

  return (
    <section className="grid grid-cols-3 gap-8 max-w-300 mx-auto">
      {products
        .filter(({ node }: ProductNode) => node.productType === "snowboard")
        .map(({ node }: ProductNode) => (
          <ProductCard key={node.id} product={node}/>
        ))
      }
    </section>
  )
}