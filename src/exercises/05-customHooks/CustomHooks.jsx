import ky from "ky";
import useRequest from "./hooks/useRequest";

const CustomHooks = () => {
  
  function fetchTodos () {
    const data =  ky(`https://jsonplaceholder.typicode.com/todos`).json()
    return data
  }

  const [todos, loading, error] = useRequest(fetchTodos)

  if (loading) {
    return <h1>Loading...</h1>
  }

  if (error) {
    return <h1 style={{color: 'red'}}>Error</h1>
  }

  console.log('todos', todos)

  return (
    <div>
      <ul>
        {todos && todos.map(todo => (
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CustomHooks