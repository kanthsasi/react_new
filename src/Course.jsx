
function Course({name,price,rating,img}){
    return(
        <div className="card-container">
        <div className="card">
            <img src={img} alt={name} />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>⭐{rating}</p>
        </div>
        </div>
    )
}



export default Course