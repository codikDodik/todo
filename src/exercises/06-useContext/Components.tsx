import {  useUserContext } from "./context";

const Sidebar = () => {
  const user = useUserContext()
  return (
    <div>
      <div>{user.name}</div>
      <div>Subscription Status: {user.isSubscribed}</div>
    </div>
  )
}


const Profile = () => {
  const user = useUserContext()
  return (
    <div>{user.name}</div>
  )
}

export {Sidebar, Profile}