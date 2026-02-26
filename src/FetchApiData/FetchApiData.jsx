import { useEffect, useState } from 'react'

import MethodAsPropChild from '../MethodAsProp/MethodAsPropChild'

function FetchApiData(){

  const [courses,setCourses] = useState(null)

  useEffect(()=>{
    
    fetch('http://localhost:3000/courses')
    .then((response)=>
      {
        return response.json()
      })
    .then((data)=>{setCourses(data)})

  },[])

  function handleDelete(id){
    const filteredCourses = courses.filter(course => course.id !== id)
    setCourses(filteredCourses)
  }

  
  if(!courses)
  {
    return(
      <>
      </>
    )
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

export default FetchApiData