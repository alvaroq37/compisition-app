import axios from 'axios'
import pokemonApi from '../api/pokemonApi'
import type { Pokemon } from '../interfaces/pokemons'
import type { PokemonsListResponse } from '../interfaces/pokemons-list.response'
import type { PokemonResponse } from '../interfaces/pokemon.response'
//import { sleep } from './sleep'

export const getPokemons = async (): Promise<Pokemon[]> => {
  //await sleep(2)
  const { data } = await pokemonApi.get<PokemonsListResponse>('/pokemon?limit=15')

  const pokemonPromises: Promise<Pokemon>[] = []

  for (const { url } of data.results) {
    const pokemonPromise = axios.get<PokemonResponse>(url).then(({ data }) => {
      return {
        id: data.id,
        name: data.name,
        frontSprite: data.sprites.front_default,
      }
    })
    pokemonPromises.push(pokemonPromise)
  }
  const pokemons = await Promise.all(pokemonPromises)
  return pokemons
}
