function Modal({ naslov, naZatvaranje, children }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{naslov}</h3>
          <button className="modal-close" onClick={naZatvaranje}>
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
