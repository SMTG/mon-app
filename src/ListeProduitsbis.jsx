import CarteProduit from "./CarteProduit";

const ListeProduitsbis = ({ produits }) => {
  return (
    <ul>
      {produits.map((produit) => (
        <CarteProduit key={produit.id} produit={produit} />
      ))}
    </ul>
  );
};
export default ListeProduitsbis;
