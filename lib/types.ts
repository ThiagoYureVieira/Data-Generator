export type FieldType = "string" | "number" | "boolean" | "enum"

export interface Field {
  id: string
  name: string
  type: FieldType
  config: {
    values?: string[]
    min?: number
    max?: number
    integer?: boolean
  }
}

export interface Collection {
  id: string
  name: string
  fields: Field[]
  createdAt: string
}
