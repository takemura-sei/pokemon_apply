export default defineEventHandler(async () => {
  return prisma.pokemon.findMany({
    orderBy: { id: 'asc' }
  })
})