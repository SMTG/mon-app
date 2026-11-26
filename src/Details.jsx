import { useState } from "react";

const Details = () => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        Click
        {visible && <p>Voici les details du produit.</p>}
      </button>
    </div>
  );
};
export default Details;
