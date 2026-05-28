import {useState} from 'react'

function FetchD ({ text }) {
    const [sprite, setSprite] = useState('');
    const [cry, setCry] = useState('');

    
    async function fetchData() {
        try{
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${text.toLowerCase()}`)
            if(!response.ok){
                throw Error("Could not get resource");
            }
            const data = await response.json()    
            setSprite(data.sprites.front_default);
            setCry(data.cries.latest);   
        }
        catch(error){
            console.error(error)
        }
    }

    return(
        <div><button onClick={fetchData}>Submit</button>
            {sprite && <img className='Pic' src={sprite} />}
            {cry && <audio src={cry} volume={0.2} controls autoPlay/>}
        </div>
    )
}
export default FetchD