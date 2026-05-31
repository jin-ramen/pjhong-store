import { client } from "@/lib/shopify"
import { productQuery } from "@/lib/queries/products"

export default async function ProductPage({ params } : { params: Promise<{ handle: string }> }) {
  const { handle } = await params

  const {data, errors, extensions} = await client.request(productQuery, {
    variables:  { handle },
  });

  console.log(data)

  return (
    <h1>{data.product.title}</h1>
  )
}