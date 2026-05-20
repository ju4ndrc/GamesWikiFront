import { useEffect,useState } from "react"
import { searchGame } from "../services/API"
import CardComponent from "./CardComponent"

export default function GridContent({
    search,
    filters
}){
    const [games,setGames] = useState([])
    const [loading, setLoading] = useState(false)
    useEffect(()=>{
        async function fetchGames() {
            try{

                setLoading(true)
    
                const data = await searchGame(
                    search,
                    filters
                )
                setGames(data || [])
            }catch(e){
                console.log(e)

            }finally{
                setLoading(false)
            }
            
        }
        fetchGames()
    },[search, filters])
    if(loading){
        return(
            <div className="loading">

                <div className="spinner"></div>

                <p>Buscando videojuegos...</p>

            </div>
        )
    }
    return(
        <div className="grid">

       {games.map((game)=>(
            
            <CardComponent
                    key={game.id}
                game={game}

            />
            
       ))}
        
            
        </div>
    )
}       