
import Course from './Course'


function SortingandFlitering(){

   const courses = [
    {
        name : "Forest",
        price : 999,
        rating : 5,
        img : "http://localhost:3000/assets/img1.jpg"
    },
    {
        name : "Sea",
        price : 1999,
        rating : 5,
         img : "http://localhost:3000/assets/img2.jpg"
    },
    {
        name : "River",
        price : 499,
        rating : 4,
        img : "http://localhost:3000/assets/img3.jpg"
    }
   ]

 const sortingbasedonrating = [...courses].sort((x,y) => y.rating-x.rating)

  const filterbasedonprice =  sortingbasedonrating.filter((course) => course.price<500)

   const mapcourseList = filterbasedonprice.map((course,index) => <Course 
   key={index}
   name={course.name} 
   price={course.price} 
   rating={course.rating}
   img = {course.img}/>)

    return(
        // <div className="card-container">
        //      {mapcourseList}
        // </div>

        
        <div className='card-container' >
            {filterbasedonprice.map((course,index) => (
                <div className='card'key={index}>
                    <img src={course.img} alt={course.name} />
                    <h3>{course.name}</h3>
                    <p>${course.price}</p>
                    <p>⭐{course.rating}</p>
                </div>
            ))}
        </div>
       
    )
}

export default SortingandFlitering