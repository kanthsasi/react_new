import { useEffect, useState } from "react"
import MethodAsPropChild from "../MethodAsProp/MethodAsPropChild"

function ERRORHANDLING(){
    
    const [courses,setCourses] = useState(null)

    const [error,setError] = useState(null)

    useEffect(() =>{
        setTimeout(()=>{
        fetch("http://localhost:3000/courses")
        .then((response)=>{
             
            if(!response.ok){
                throw Error("Coundn't retrive data")
            }

            return response.json()
        })
        .then((data)=>setCourses(data))
        .catch((error)=>{
            setError(error.meassage)
        })
        },5000)
    },[])

    function deleteHandling(id){
        const filteredData = courses.filter((course)=>course.id !== id)
        setCourses(filteredData)
    }

    if(!courses)
    {
        return(
            <>
            {!error && <img src="../data/assets/LoadingGif.gif"></img>}
            {error && <p>{error}</p>}
            </>
        )
    }

    const sortedCourse = [...courses].sort((a,b)=>b.rating - a.rating)

    const finalcourses = sortedCourse.map((course)=>
        <MethodAsPropChild
        key={course.id}
        name={course.name}
        price={course.price}
        rating={course.rating}
        img={course.img}
        deletedata={deleteHandling}/>
    )
    return(
          <div className="card-container">
            {finalcourses}
          </div>
    )
}

export default ERRORHANDLING