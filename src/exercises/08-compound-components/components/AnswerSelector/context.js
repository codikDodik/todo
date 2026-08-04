import { createContext, useContext } from 'react'

export const AnswerSelectorContext = createContext()

export function useAnswerSelectorContext() {
  const context = useContext(AnswerSelectorContext)
  return context
}