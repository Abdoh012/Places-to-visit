import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

function Modal({ children, open }) {
  
  const dialog = useRef();

  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else dialog.current.close();
  }, [open]);

  return createPortal(
    <dialog className="modal" ref={dialog}>
      {/* 
      Solutions to make sure that the timer will be executed after the dialog is shown in the screen
      - {open ? children : null} if open is true run the component function
       */}
      {open ? children : null}
    </dialog>,
    document.getElementById("modal")
  );
}

export default Modal;
