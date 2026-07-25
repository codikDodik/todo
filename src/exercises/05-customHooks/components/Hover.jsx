import { useRef } from 'react'
import useHover from '../hooks/useHover'

const Hover = () => {

  const myRef = useRef()
  const anotherRef = useRef()
  
  const isHover = useHover(myRef)
  const isAnotherHover = useHover(anotherRef)

  console.log(isHover)
  console.log(isAnotherHover)

  return (
    <div>
      <div ref={myRef} style={{width: 300, height: 300, background: isHover ? 'green' : 'red'}}>
      </div>
      <div ref={anotherRef} style={{width: 300, height: 300, background: isAnotherHover ? 'black' : 'blue'}}>
      </div>
    </div>
  )
}

export default Hover