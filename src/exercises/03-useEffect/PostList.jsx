import ky from "ky"
import { useState, useEffect } from "react"

export const PostList = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setTimeout(() => { 
      getPosts()
      setCount((count) => count + 5)
    }, 5000)
  
    return () => {
      clearTimeout(interval)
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
  


  return (
    <div>


      {loading ? <p>Загрузка...</p>: (      
        <ul>
        {
          posts.slice(count, count + 5).map((el) => (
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
