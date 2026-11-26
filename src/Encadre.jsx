const Encadre = ({ titre, children }) => {
  return (
    <section className="encadre">
      <h3>{titre}</h3>
      {children}
    </section>
  );
};
export default Encadre;
