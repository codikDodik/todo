import { useState } from 'react'
import { useEffectSkipMount } from '../hooks'
import { AnswerSelectorContext } from '../context'
import './AnswerSelector.css'
import { Radio } from '../Radio/Radio'

const AnswerSelector = ({ children, id, onChange}) => {

  const [answer, setAnswer] = useState()

  useEffectSkipMount(() => {
    onChange({id, answer})
  
  }, [answer]);
  
  return (
    <AnswerSelectorContext.Provider value={{answer, setAnswer, questionId: id}}>
      <div className='answer-selector-container'>
        {children}
      </div>
    </AnswerSelectorContext.Provider>
  )
}

AnswerSelector.Radio = Radio

export default AnswerSelector