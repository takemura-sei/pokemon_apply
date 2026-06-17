export const usePokemon = () => {
  const { data, error } = useFetch('/api/pokemon')
  return { data, error }
}