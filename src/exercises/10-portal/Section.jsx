import React from 'react'

const Section = ({counter}) => {
  return (
    <div styles={{marginBottom: '40px'}}>
      <h1>{`Значение счетчика: ${counter}`}</h1>
    </div>
  )
}

export default Section