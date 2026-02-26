import MethodAsPropChild from "../MethodAsProp/MethodAsPropChild"
import useFetch from "./USEFETCH"

function USEEFFECTCourseList(){

   const [courses,setCourses,error] = useFetch("http://localhost:3000/courses")


   function deleteHandling(id){
    const filteredData = courses.filter((course)=> course.id !== id)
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

   const finalcourses = courses.map((course)=>(<MethodAsPropChild
   key={course.id}
   name={course.name}
   price={course.price}
   rating={course.rating}
   img={course.img}
   id={course.id}
   deletedata={deleteHandling}/>))

    return(
        <div className="card-container">
            {finalcourses}
        </div>
    )
}

export default USEEFFECTCourseList