import "./style.scss"
import {ReactNode} from 'react'

type ModalProps = {
  children: ReactNode
}

export const Modal = ({ children }: ModalProps) => {
  return (
    <div className="modal">
      <div className="modal-content">{children}</div>
    </div>
  )
}

export default Modal
