import Image from "next/image"

import { client } from "@/lib/client/shopify"
import { productQuery } from "@/lib/queries/products"
import ProductCard from "../product-card";

export default async function ProductPage({ params } : { params: Promise<{ handle: string }> }) {
  const { handle } = await params

  const {data, errors, extensions} = await client.request(productQuery, {
    variables:  { handle },
  });

  const product = data.product

  console.log(data)

  return (
    <ProductCard product={product} />
  )
}