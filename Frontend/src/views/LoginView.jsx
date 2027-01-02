import AuthLayout from '../components/AuthLayout.jsx';
import Campo from '../components/Campo.jsx';
import { useState } from 'react';
import { API_BASE_URL } from '../api/config.js';

// pantalla inicio sesión
export default function Login({ onLoginSuccess }) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [cargando, setCargando] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		setCargando(true);

		try {
			const response = await fetch(`${API_BASE_URL}/login`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
				},
				body: JSON.stringify({ email, password }),
			});

			const json = await response.json();

			if (response.ok) {
				// Llamamos a la función de App.jsx pasándole el usuario y el token
				onLoginSuccess(json.data, json.token);
			} else {
				// Mostramos el mensaje de error que devuelve Laravel ("Email o contraseña incorrectos")
				setError(json.mensaje || 'Error al iniciar sesión');
			}
		} catch (err) {
			setError('No se pudo conectar con el servidor');
		} finally {
			setCargando(false);
		}
	};

	return (
		<AuthLayout titulo='Iniciar sesión' error={error}>
			<form onSubmit={handleSubmit}>
				<Campo label='Correo electrónico' type='email' value={email} onChange={setEmail} />
				<Campo label='Contraseña' type='password' value={password} onChange={setPassword} />
				<button type='submit' className='btn btn-primary btn-wide' disabled={cargando}>
					{cargando ? 'Entrando...' : 'Entrar'}
				</button>
			</form>
		</AuthLayout>
	);
}
