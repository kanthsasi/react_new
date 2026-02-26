import { useEffect, useState } from 'react'

import MethodAsPropChild from '../MethodAsProp/MethodAsPropChild'

function USEEFFECT(){

  const [courses,setCourses] = useState([
    { id:1, name:"Forest", price:999, rating:5, img:"http://localhost:3000/assets/img1.jpg" },
    { id:2, name:"Sea", price:1999, rating:5, img:"http://localhost:3000/assets/img2.jpg" },
    { id:3, name:"River", price:499, rating:4, img:"http://localhost:3000/assets/img3.jpg" },
    { id:4, name:"City", price:499, rating:4, img:"http://localhost:3000/assets/img4.jpg" }
  ])

  //Initially render time only useEffect called
//   useEffect(()=>{
//     console.log("Initially render time only useEffect called")
//   },[])

  //State Change means it also Called and from this component any method trigger means only it will be called
   useEffect(()=>{
    console.log("State Change menas it also Called")
  },[courses])

  function handleDelete(id){
    const filteredCourses = courses.filter(course => course.id !== id)
    setCourses(filteredCourses)
  }

  // ✅ Sort from state
  const sortedCourse = [...courses].sort((a,b) => a.rating - b.rating)

  const finalcourses = sortedCourse.map(course => (
    <MethodAsPropChild
      key={course.id}
      id={course.id}
      name={course.name}
      price={course.price}
      rating={course.rating}
      img={course.img}
      deletedata={handleDelete}
    />
  ))

  return(
    <div className='card-container'>
      {finalcourses}
    </div>
  )
}

export default USEEFFECT