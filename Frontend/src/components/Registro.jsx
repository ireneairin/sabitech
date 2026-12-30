import { useState } from "react";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export default function Registro({ onLoginSuccess }) {
  const [mensaje, setMensaje] = useState("");

  async function enviar(e) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));

    try {
      const res = await fetch(`${API}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(datos),
      });
      const json = await res.json();

      if (!res.ok) return setMensaje(json.message);

      onLoginSuccess(json.data, json.token);
      setMensaje("Cuenta creada");
    } catch {
      setMensaje("No se ha podido conectar con el servidor");
    }
  }

  return (
    <form onSubmit={enviar}>
      <input name="name" placeholder="Nombre" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Contraseña" minLength={8} required />
      <input name="password_confirmation" type="password" placeholder="Repite la contraseña" minLength={8} required />
      <button>Crear cuenta</button>
      <p>{mensaje}</p>
    </form>
  );
}