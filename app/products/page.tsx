import { client } from "@/lib/client/shopify"
import { allProductsQuery, productTypesQuery } from "@/lib/queries/products"
import { ProductNode } from "@/types/shopify-type"

import ProductCard  from "./product-card"
import CategoryDropdown from "./category-dropdown"
import { Suspense } from "react";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ type?: string }>}) {
  const { type } = await searchParams

  const [{ data: productsData }, { data: typesData }] = await Promise.all([
    client.request(allProductsQuery, { variables: { first: 25 } }),
    client.request(productTypesQuery, { variables: { first: 20 } })
  ])

  const products = productsData.products.edges.filter(({ node }: ProductNode) => ( type ? node.productType === type : true ))
  const types = typesData.productTypes.edges.map(({ node }: { node: string}) => node)

  return (
    <section className="flex flex-col gap-8 max-w-300 mx-auto py-16">
      <Suspense fallback={null}>
        <CategoryDropdown types={ types }/>
      </Suspense>
      <div className="grid grid-cols-3 gap-8">
        {products
          .map(({ node }: ProductNode) => (
            <ProductCard key={node.id} product={node}/>
          ))
        }
      </div>

    </section>
  )
}

