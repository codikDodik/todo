import React, { useState } from 'react'

const Form = () => {
const [name, setName] = useState('')
const [value, setValue] = useState('')
const [obj, setObj] = useState({
})

const handleCreateObj = () => {
  if (name.trim() == '') {
    return
  }
  setObj((prevObj) => ({
    ...prevObj,
    [name]: value
  }))
  setName('')
  setValue('')
  console.log(obj)
}

  return (
    <div>
      <div style={{"display": "flex"}}>
        <p>Название поля:</p>
        <input onChange={(e) => setName(e.target.value)} type="text" value={name}/>
      </div>
      <div style={{"display": "flex"}}>
        <p>Значение поля:</p>
        <input onChange={(e) => setValue(e.target.value)} type="text" value={value} />
      </div>
      <button onClick={() => handleCreateObj()}>Создать поле в объекте</button>
      <p>Объект: <span>{JSON.stringify(obj)}</span></p>
    </div>
  )
}

export default Form
