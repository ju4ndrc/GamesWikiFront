import { useState } from "react"
export default function SearchBar({setSearch}){
    const [input,setInput] = useState("")
    function handleSubmit(e){
        e.preventDefault()
        setSearch(input)
    }
    return(
    <section className="hero">
        <h2>Search. Discover. Play.</h2>
        <p>Motor de juegos de alto rendimiento</p>

        <form className="search-box"
            onSubmit={handleSubmit}
        >
        <input type="text" placeholder="Buscar juegos..." 
            value={input}
            onChange={(e)=>{
                setInput(e.target.value)
            }}
        />
        <button type="submit" >Search</button>
        </form>
    </section>
    )
}