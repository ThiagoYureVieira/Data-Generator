import { NextResponse } from "next/server"
import { getCollections, saveCollection } from "@/lib/storage"
import { Collection } from "@/lib/types"
import { randomUUID } from "crypto"

export async function GET() {
  return NextResponse.json(getCollections())
}

export async function POST(req: Request) {
  const body = await req.json()

  const collection: Collection = {
    id: randomUUID(),
    name: body.name,
    fields: body.fields,
    createdAt: new Date().toISOString(),
  }

  saveCollection(collection)

  return NextResponse.json(collection, { status: 201 })
}
