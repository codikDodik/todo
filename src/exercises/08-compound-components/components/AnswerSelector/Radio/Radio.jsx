import { useAnswerSelectorContext } from '../context'
import './Radio.css'

export function Radio ({id, children}) {

  const {questionId, setAnswer} = useAnswerSelectorContext()
  
  const handleClick = () => {
    setAnswer(id)
  }

  return (
    <label className="radio" htmlFor={id}>
      <input 
        type="radio" 
        name={questionId}
        id={id}
        value={id}
        onClick={handleClick}
      />
      <span className="radio-checkmark"></span>
    </label>
  )
}