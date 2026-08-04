import { question1 as q1 } from './components/AnswerSelector/data/questions'
import AnswerSelector from './components/AnswerSelector/index'

const CompoundComponents = () => {

  const handleAnswerChange = () => {

  }

  return (
    <div>
      <AnswerSelector id={q1.id} onChange={handleAnswerChange}>
        {q1.answers.map(({id, title}) => (
        <AnswerSelector.Radio key={id} id={id}>{title}</AnswerSelector.Radio>
        ))}
      </AnswerSelector>
    </div>
  )
}

export default CompoundComponents