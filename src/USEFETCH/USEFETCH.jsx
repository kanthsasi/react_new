import { useEffect, useState } from "react"

function useFetch(url) {
    
   const [data, setData] = useState(null)

   const [error, setError] = useState(null)

   useEffect(() => {
      fetch(url)
         .then((res) => {
            if (!res.ok) {
               throw new Error("Failed to fetch data")
            }
            return res.json()
         })
         .then((json) => {
            setData(json)
         })
         .catch((err) => {
            setError(err.message)
         })
   }, [url])

   return [data, setData, error,setError]
}

export default useFetch