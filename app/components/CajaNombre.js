import { useState } from "react";

const CajaNombre = ({ datosNombre, indice }) => {
  const [contador, setContador] = useState(0);
  const addOneLike = (e) => {
    setContador(contador + 1);
  };
  return (
    <div className="caja-nombre" key={indice}>
      <div className="nombre-cabecera">{indice + 1} </div>
      <div className="nombre-amigo">{datosNombre.nombre}</div>
      <div className="likes-amigo">
        <div className="likes-count">{contador}</div>
        <div className="likes-button">
          <button onClick={addOneLike}>Like!</button>
        </div>
      </div>
    </div>
  );
};

export default CajaNombre;
