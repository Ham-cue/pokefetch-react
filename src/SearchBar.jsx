

function SearchBar({ text, setText, pokemonList }) {
    const filtered = text.length > 1 
  ? pokemonList.filter(p => p.startsWith(text.toLowerCase()))
  : [];

  const handleChange = (e) => {
    setText(e.target.value); 
  };
  
  

  return (<div>
    <input className="Bar"
      type="text" 
      value={text} 
      onChange={handleChange} 
      placeholder="Charizard" 
    />
    <select className="DropD" onChange={(e) => setText(e.target.value)}>
  { filtered.map((p, i) => (
    <option key={i} value={p}>{p}</option>
  ))}
</select></div>
  );
}
export default SearchBar