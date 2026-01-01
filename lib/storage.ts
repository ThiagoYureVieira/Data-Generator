import fs from "fs"
import path from "path"
import { Collection } from "./types"

const filePath = path.join(process.cwd(), "data/collections.json")

function readData(): { collections: Collection[] } {
  if (!fs.existsSync(filePath)) {
    return { collections: [] }
  }

  const raw = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(raw)
}

function writeData(data: { collections: Collection[] }) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

export function getCollections(): Collection[] {
  return readData().collections
}

export function saveCollection(collection: Collection) {
  const data = readData()
  data.collections.push(collection)
  writeData(data)
}
