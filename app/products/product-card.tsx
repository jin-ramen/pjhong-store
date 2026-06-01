import Image from "next/image"
import Link from "next/link"

import { Product } from "@/types/shopify-type"
import AddToCartBtn from "./add-to-cart-btn"

export default function ProductCard( { product }: { product: Product }) {
  return (
    <article className="flex flex-col gap-4 items-start">
      <Link 
        href={`/products/${product.handle}`}
        className="relative w-75 min-h-75"
      >
        {product.featuredImage ? (
          <Image 
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? "Product image"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-black" />
        )}
      </Link>

      <div>
        <h1>{product.title}</h1>
        <span>{product.priceRange.minVariantPrice.currencyCode} {product.priceRange.minVariantPrice.amount}</span>
      </div>

      <AddToCartBtn variantId={product.variants.edges[0].node.id} />
    </article>
  )
}