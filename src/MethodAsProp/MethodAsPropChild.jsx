import { useState } from "react"


function MethodAsPropChild({name,img,price,rating,id,deletedata}){

    const[purchased,setPurchased] = useState(0)

    const[discount,setDiscount] = useState(price)

    function BuyPicture(){
        setPurchased(1)
    }

    function applydDiscount(amt){
        setDiscount(discount-amt)
    }
    return(
    <div className="card-container">
        <div className="card">
            <img src={img} alt={name} />
            <h3>{name}</h3>
            <p>${ discount }</p>
            <button onClick={() =>{applydDiscount(100)}}>Discount</button>
            <p>⭐{rating}</p>
           <button onClick={()=>{BuyPicture()}}>Buy</button>
           <p>{purchased == 1 ? "Successfully purchased" : "Go for it"}</p>
           <button onClick={()=>{deletedata(id)}}>Delete</button>
        </div>
    </div>
    )
}

export default MethodAsPropChild