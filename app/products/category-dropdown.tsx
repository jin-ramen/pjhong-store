"use client"
import { useRouter, useSearchParams } from "next/navigation"

export default function CategoryDropdown({ types }: { types: string[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const type = e.target.value
    router.push(type ? `/products?type=${type}` : "/products")
  }

  return (
    <select
      defaultValue={searchParams.get("type") ?? ""}
      onChange={handleChange}
      className="border p-4"
    >
      <option value="">All</option>
      {types.map((type: string) => (
        <option key={type} value={type}>{type}</option>
      ))}
    </select>
  )
}