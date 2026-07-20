import ky from "ky"
import { useState, useEffect } from "react"

export const PostList = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => { getPosts() }, 5000)
  
    return () => {
      clearInterval(interval)
    }
  }, []);

  const getPosts = async () => {
    setLoading(true)
    try {
      const posts = await ky
      .get(`https://jsonplaceholder.typicode.com/posts`)
      .json()
  
      setPosts(posts)
    } catch (error) {
      console.log(error.message)
    } finally {
      setLoading(false)
    }
  }
  
  

  console.log(posts)

  return (
    <div>


      {loading ? <p>Загрузка...</p>: (      
        <ul>
        {
          posts.map((el) => (
            <li key={el.id}>
              <p>{el.title}</p>
              <p>{el.body}</p>
            </li>
          ))
        }
      </ul>)}
    </div>
  )
}
