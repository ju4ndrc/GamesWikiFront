const BASE_URL = "http://127.0.0.1:8000/"

export async function searchGame(search ,filters={}) {
    try{
        const query = new URLSearchParams({
            searchGame: search,
            genre: filters.genre || "",
            platform:filters.platform || ""
            
        })

        const response = await fetch(
            
            `${BASE_URL}search?searchGame=${search}`

        )
        const data = await response.json() 
        return data
    }catch(e){
        console.error(e)
    }
    
}