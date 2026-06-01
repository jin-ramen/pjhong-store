"use server"
import { cookies } from "next/headers"
import { client } from "@/lib/client/shopify"
import { cartCreateMutation, cartAddMutation } from "@/lib/queries/cart"

export async function addToCart(variantId: string) {
  const cookieStore = await cookies()
  const cartId = cookieStore.get("cartId")?.value

  if (cartId) {
    const { data, errors } = await client.request(cartAddMutation, {
      variables: {
        cartId,
        lines: [{ quantity: 1, merchandiseId: variantId }]
      }
    })
    return data.cartLinesAdd.cart
  } else {
    const { data, errors } = await client.request(cartCreateMutation, {
      variables: {
        input: {
          lines: [{ quantity: 1, merchandiseId: variantId }]
        }
      }
    })

    const newCartId = data.cartCreate.cart.id
    cookieStore.set("cartId", newCartId)
    return data.cartCreate.cart
  }
}