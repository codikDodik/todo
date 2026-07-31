import { useState } from 'react'
import Dashboard from './Dashboard'
import { DashboardContext } from './context'

export interface User {
  isSubscribed: boolean;
  name: string;
}

const UseContext = () => {
  const [user] = useState<User>({
    isSubscribed: true,
    name: "You"
  })

  return (
    <DashboardContext.Provider value={user}>
      <Dashboard />
    </DashboardContext.Provider>
  )
}

export default UseContext