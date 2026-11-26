const CarteProduit = ({ produit }) => {
  return (
    <li>
      {produit.id}-{produit.nom}:{produit.prix} FCFA:{produit.image}
    </li>
  );
};
export default CarteProduit;
