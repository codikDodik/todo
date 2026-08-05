import React, { useState } from 'react'
import Header from './Header'
import Section from './Section'

const Portal = () => {

  const [counter, setCounter] = useState(0)
  
  return (
    <div>
      <Header setCounter={setCounter} counter={counter}/>
      <Section counter={counter} />
    </div>
  )
}

export default Portal