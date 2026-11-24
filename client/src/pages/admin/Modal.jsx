import { useEffect, useRef } from "react";
import { button } from "./shared";

export default function Modal({ title, children, onClose, busy }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} aria-label={title}
      className="m-auto max-h-[90dvh] w-[min(94vw,45rem)] overflow-y-auto rounded-xl bg-white p-5 shadow-2xl backdrop:bg-black/50 sm:p-7"
      onCancel={event => { event.preventDefault(); if (!busy) onClose(); }}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">{title}</h2>
        <button type="button" className={button} disabled={busy} onClick={onClose}>Close</button>
      </div>
      {children}
    </dialog>
  );
}
