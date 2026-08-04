import React from 'react'
import { TipContext } from './Tip'
import { useTipContext } from '../context/useTipContext'

const Trigger = ({children}) => {
  const {setOpened} = useTipContext(TipContext)

  return (
    <div className='tip-trigger'
    onMouseEnter={() => setOpened(true)} 
    onMouseLeave={() => setOpened(false)}
    >
      {children}
    </div>
  )
}

export default Trigger