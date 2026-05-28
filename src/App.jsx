import { useState, useEffect} from 'react'
import SearchBar from './SearchBar'
import FetchD from './FetchD'


function App() {
  const [text, setText] = useState('');
  const [pokemonList, setPokemonList] = useState([]);

useEffect(() => {
  fetch('https://pokeapi.co/api/v2/pokemon?limit=1000')
    .then(res => res.json())
    .then(data => setPokemonList(data.results.map(p => p.name)));
}, []);

  return (
    <div>
      <h1>PokeFetch</h1>
      <SearchBar text={text} setText={setText} pokemonList={pokemonList} />
      <FetchD text={text} />
    </div>
  )
}

export default App
