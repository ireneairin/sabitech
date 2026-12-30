import { useState } from 'react';
import { API_BASE_URL } from '../api/config.js';

const inputStyle = {
	padding: '10px',
	borderRadius: '6px',
	border: '1px solid #ccc',
};

// pantalla registro
export default function Registro({ onLoginSuccess }) {
	const [nombre, setNombre] = useState('');
	const [apellido, setApellido] = useState('');
	const [ciudad, setCiudad] = useState('');
	const [telefono, setTelefono] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [passwordConfirmation, setPasswordConfirmation] = useState('');
	const [error, setError] = useState('');
	const [cargando, setCargando] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		setCargando(true);

		try {
			const response = await fetch(`${API_BASE_URL}/register`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Accept': 'application/json',
				},
				body: JSON.stringify({
					nombre,
					apellido,
					ciudad,
					telefono,
					email,
					password,
					password_confirmation: passwordConfirmation,
				}),
			});

			const json = await response.json();

			if (response.ok) {
				// Llamamos a la función de App.jsx pasándole el usuario y el token
				onLoginSuccess(json.data, json.token);
			} else {
				const primerErrorCampo = json.errors
					? Object.values(json.errors).flat()[0]
					: null;
				setError(primerErrorCampo || json.mensaje || json.message || 'Error al crear la cuenta');
			}
		} catch (err) {
			setError('No se pudo conectar con el servidor');
		} finally {
			setCargando(false);
		}
	};

	return (
		<div className='login-card'>
			<h2>Crear cuenta</h2>

			{error && (
				<p style={{ color: '#d32f2f', backgroundColor: '#fdecea', padding: '10px', borderRadius: '6px', marginTop: '15px', fontSize: '14px' }}>
					{error}
				</p>
			)}

			<form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
				<input
					type="text"
					placeholder="Nombre"
					maxLength={100}
					value={nombre}
					onChange={(e) => setNombre(e.target.value)}
					required
					style={inputStyle}
				/>
				<input
					type="text"
					placeholder="Apellido"
					maxLength={100}
					value={apellido}
					onChange={(e) => setApellido(e.target.value)}
					required
					style={inputStyle}
				/>
				<input
					type="text"
					placeholder="Ciudad"
					maxLength={100}
					value={ciudad}
					onChange={(e) => setCiudad(e.target.value)}
					required
					style={inputStyle}
				/>
				<input
					type="tel"
					placeholder="Teléfono (ej. +34 600123456)"
					maxLength={20}
					pattern="^\+?[0-9 ]{9,20}$"
					value={telefono}
					onChange={(e) => setTelefono(e.target.value)}
					required
					style={inputStyle}
				/>
				<input
					type="email"
					placeholder="Correo electrónico"
					maxLength={255}
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
					style={inputStyle}
				/>
				<input
					type="password"
					placeholder="Contraseña (mín. 8 caracteres)"
					minLength={8}
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
					style={inputStyle}
				/>
				<input
					type="password"
					placeholder="Repite la contraseña"
					minLength={8}
					value={passwordConfirmation}
					onChange={(e) => setPasswordConfirmation(e.target.value)}
					required
					style={inputStyle}
				/>
				<button
					type="submit"
					disabled={cargando}
					className="btn btn--primary-solid"
					style={{ padding: '10px', cursor: cargando ? 'not-allowed' : 'pointer' }}
				>
					{cargando ? 'Creando cuenta...' : 'Crear cuenta'}
				</button>
			</form>
		</div>
	);
}