export default function({filters,setFilters}){
    function handlePlatform(platform){
        setFilters({
            ...filters,
            platform
        })
    }
    function handleGenre(genre){
    setFilters({
        ...filters,
        genre
    })
    }

    return(
  
        <aside className="sidebar">
        <h3>Filtros</h3>

        <div className="filter">
            <p>Plataforma</p>
            <label><input type="checkbox" onChange={()=>handlePlatform("pc")} /> PC</label>
            <label><input type="checkbox" onChange={()=>handlePlatform("playstation")}/> PlayStation</label>
            <label><input type="checkbox"onChange={()=>handlePlatform("xbox")}/> Xbox</label>
        </div>

        <div className="filter">
            <p>Género</p>
            <label><input type="checkbox" onChange={()=>{handleGenre("rpg")}}/> RPG</label>
            <label><input type="checkbox" onChange={()=>{handleGenre("action")}}/> Acción</label>
            <label><input type="checkbox" onChange={()=>{handleGenre("sci-fi")}}/> Sci-Fi</label>
        </div>
        </aside>
    
    )
}