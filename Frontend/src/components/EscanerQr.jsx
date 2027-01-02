import { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";

const API = "http://localhost:8080/api";

export default function EscanerQr() {
  const [resultado, setResultado] = useState(null);

  async function validar(codigos) {
    const res = await fetch(`${API}/accesos/qr`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ token: codigos[0].rawValue }),
    });
    const datos = await res.json();
    setResultado(datos.mensaje);
  }

  if (resultado) {
    return (
      <>
        <p>{resultado}</p>
        <button onClick={() => setResultado(null)}>Escanear otro</button>
      </>
    );
  }

  return <Scanner onScan={validar} />;
}