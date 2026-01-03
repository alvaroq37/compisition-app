import axios from 'axios'

//Se crea la variable que realizara las peticiones mediante axios
const pokemonApi = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
})

export default pokemonApi
