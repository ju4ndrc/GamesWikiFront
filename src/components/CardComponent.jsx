
export default function CardComponent({game}){
    return(
        <div className="card">
                <img src={game.img}/>
                <h4>{game.title}</h4>
                <p className="price">${game.price?.price}</p>
                <p>⭐ {game.rating?.rating}</p>
                <a href={game.trailer}
                    target="_blank"
                >
                    <button >Trailer</button>
                </a>
                
                </div>

    )
}
