import Image from "next/image"
import Link from "next/link"

import { Product } from "@/types/shopify"

export default function ProductCard( { product }: { product: Product }) {
  return (
    <article>
      <Link 
        href={`/products/${product.handle}`}
        className="flex flex-col"
      >
        <div className="relative w-75 min-h-75">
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
            <div className="w-full h-full bg-amber-500" />
          )}
        </div>

        <h1>{product.title}</h1>
        <span>{product.priceRange.minVariantPrice.currencyCode} {product.priceRange.minVariantPrice.amount}</span>
      </Link>
    </article>
  )
}