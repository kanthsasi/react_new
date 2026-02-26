function OnClickEvent({name,price,rating,img}){

    function BuyPicture(discount,e){
        console.log(name,"purchased with",discount,"% discount")
        console.log(e)
    }
    return(
        <div className="card-container">
        <div className="card">
            <img src={img} alt={name} />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>⭐{rating}</p>
            <button onClick={(event)=>{BuyPicture(20,event)/*;console.log(event)*/}}>Buy</button>
        </div>
        </div>
    )
}

export default OnClickEvent