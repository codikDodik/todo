import { useContext } from "react";
import { TipContext } from '../components/Tip'

export function useTipContext() {
  const context = useContext(TipContext)

  if (!context) {
    throw new Error ('This component should be used whithin <Tip> component')
  }
  return context
}