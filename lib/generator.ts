import { Field } from "./types"

function randomFromArray<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateValue(field: Field) {
  const c = field.config

  switch (field.type) {
    case "string":
    case "enum":
      return c.values ? randomFromArray(c.values) : ""

    case "number":
      if (c.min === undefined || c.max === undefined) return 0
      const n = Math.random() * (c.max - c.min) + c.min
      return c.integer ? Math.floor(n) : n

    case "boolean":
      return Math.random() > 0.5
  }
}

export function generateItem(fields: Field[]) {
  const item: Record<string, unknown> = {}

  for (const field of fields) {
    item[field.name] = generateValue(field)
  }

  return item
}

export function generateMany(fields: Field[], amount: number) {
  return Array.from({ length: amount }, () =>
    generateItem(fields)
  )
}
