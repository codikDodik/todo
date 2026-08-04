import { useTipContext } from '../context/useTipContext'
import { TipContext } from './Tip'

const Content = ({children}) => {
  const {opened} = useTipContext(TipContext)
  return opened && <div className='tip-content'>{children}</div>
}

export default Content