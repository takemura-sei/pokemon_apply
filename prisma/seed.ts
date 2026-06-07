import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/client/client'
import 'dotenv/config'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })
const BASE = 'https://pokeapi.co/api/v2'

async function main() {
  for (let id = 1; id <= 151; id++) {
    const res = await fetch(`${BASE}/pokemon/${id}`)
    const data = await res.json()

    await prisma.pokemon.upsert({
      where: { id },
      update: {},
      create: {
        id,
        name: data.name,
        types: data.types.map((t: any) => t.type.name),
        imageUrl: data.sprites.other['official-artwork'].front_default,
        height: data.height,
        weight: data.weight,
      },
    })
    console.log(`✓ ${id}: ${data.name}`)
  }
}

main().finally(() => prisma.$disconnect())
