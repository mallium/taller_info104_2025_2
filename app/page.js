"use client";
import data from "./data/nombres.json";
import CajaNombre from "./components/CajaNombre";
import { useState, useEffect } from "react";
export default function Page() {
  const [contador, setContador] = useState(0);
  const funcionAprietame = (e) => {
    setContador(contador + 1);
  };

  useEffect(() => {
    return alert("Página cargada!");
  }, []);

  useEffect(() => {
    let intervalId;
    if (contador > 3 && contador < 10) {
      intervalId = setInterval(() => {
        setContador(contador + 1);
      }, 333);
    } else {
      if (contador >= 10) setContador(0);
    }
    return () => clearInterval(intervalId); //This is important
  }, [contador]);

  return (
    <>
      <center>
        <h1>{data.titulo}</h1>
        {
          // uso de useState
        }
        <div>{contador}</div>
        <button onClick={funcionAprietame} className="boton1">
          Cliqueame!
        </button>
        <div>
          {data.amigos.map((amigo, i) => (
            <CajaNombre key={i} datosNombre={amigo} indice={i}></CajaNombre>
          ))}
        </div>
      </center>
    </>
  );
}
