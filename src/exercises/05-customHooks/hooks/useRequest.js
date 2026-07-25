import { useState, useEffect } from "react";

export default function (request) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setTimeout(() => { 
      request()
        .then(response => {setData(response)
          console.log(response)
        } )
        .catch(error => setError(error))
        .finally(() => setLoading(false))
     }, 2000)
  }, []);

  return [data, loading, error]
}