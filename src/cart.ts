export type Item = { sku: string; price: number; qty: number }

export function subtotal(items: Item[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0)
}

export function itemCount(items: Item[]): number {
  return items.reduce((n, i) => n + i.qty, 0)
}

export function removeSku(items: Item[], sku: string): Item[] {
  return items.filter((i) => i.sku !== sku)
}
