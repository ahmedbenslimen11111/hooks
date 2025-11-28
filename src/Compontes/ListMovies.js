import CardMovie from "./CardMovie"

const ListMovies=({movies, titleInput, rate})=>{
    var x = movies.filter((el,i,t)=>el.title.toLowerCase().includes(titleInput.toLowerCase()) && el.rating >= rate )

    return(
        <div id="listMovie">
            {
                x.lengh == 0 ?
                <h1>not found</h1>
                :
                x.map((el,i,t)=> <CardMovie el={el}/>)
            }
        </div>
    )
}

export default ListMovies