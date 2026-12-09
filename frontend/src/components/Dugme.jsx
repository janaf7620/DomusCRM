function Dugme({ children, naKlik, tip = 'button', izgled = 'glavno' }) {
  return (
    <button type={tip} className={'btn btn-' + izgled} onClick={naKlik}>
      {children}
    </button>
  );
}

export default Dugme;
