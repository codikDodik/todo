import {createContext, useContext} from 'react'
import { User } from './UseContext'

export const DashboardContext = createContext<User | undefined>(undefined)

export function useUserContext() {
  const user = useContext(DashboardContext)

  if ( user === undefined) {
    throw new Error('ошибочка')
  }

  return user
}