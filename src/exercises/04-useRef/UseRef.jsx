import { useState, useEffect, useRef } from "react"

const UseRef = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5])
  const ulRef = useRef()

  const addNumber = () => {
    setNumbers([...numbers, numbers.length + 1])
  }
  
  const handleScroll = () => {
    console.log('был скролл')
  }
  
useEffect(() => {
  const ul = ulRef.current
  ul.addEventListener('scroll', handleScroll)
  return () => ul.removeEventListener('scroll', handleScroll)
}, [numbers])
  
  const removeScroll = () => {
    ulRef.current.removeEventListener('scroll', handleScroll)
  }

  return (
    <div>
      <div >
        <ul ref={ulRef} style={{
        height: '200px',
        overflow: 'auto',
        border: '1px solid #ccc',
        borderRadius: '4px',
        padding: '8px',
        marginBottom: '8px'
      }}>
          {numbers.map((el, i) => (
            <li key={i}>{el}</li>
          ))}
        </ul>
      </div>

      <button onClick={addNumber}>Добавить число</button>
      <button onClick={removeScroll}>Не следить</button>
    </div>
  )
}

export default UseRef