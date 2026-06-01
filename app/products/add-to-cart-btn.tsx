"use client"
import { addToCart } from "@/lib//cart-actions"

export default function AddToCartBtn({ variantId }: { variantId: string }) {
  return (
    <button
      onClick={() => addToCart(variantId)}
      className="border py-2 px-4 rounded-xl bg-amber-600 text-amber-50 hover:bg-amber-800"
    >
      Add to Cart
    </button>
  )
}