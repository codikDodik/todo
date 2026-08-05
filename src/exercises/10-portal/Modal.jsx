import { useEffect } from "react";
import "./Modal.css";
import { createPortal } from "react-dom";
import { Overlay } from "./Overlay";

const modalElement = document.getElementById("modal");

const Modal = ({ children, onClose }) => {
  
  useEffect(() => {
    function onEsc(evt) {
      if (evt.code === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", onEsc);

    return () => document.removeEventListener("keydown", onEsc);
  }, []);

  return createPortal(
    <div onClick={onClose}>
      <div className="modal">
        <button onClick={onClose}>x</button>
        {children}
      </div>
      <Overlay />
    </div>,
    modalElement,
  );
};

export default Modal;
