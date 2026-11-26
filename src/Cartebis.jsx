const Cartebis = ({ titre, description, couleur = "blue" }) => {
  return (
    <div style={{ borderLeft: "6px solid" + couleur }}>
      <h3>{titre}</h3>
      <p>{description}</p>
      <p>{couleur}</p>
    </div>
  );
};
export default Cartebis;
