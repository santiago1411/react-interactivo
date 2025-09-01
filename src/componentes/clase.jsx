import Saludo from "./saludo";
import Contador from "./contador";
import BotonPersonalizado from "./boton";

function Clase() {
  const saludar = () => {
    alert("¡Hola Santiago!");
  }

  return (
    <div>
      <Saludo nombre="Santiago"/>
      <BotonPersonalizado texto="Saludar" color="blue" onClick={saludar} />
      <Contador />
    </div>
  );
}

export default Clase;