import AuthLayout from './AuthLayout.jsx';
import Campo from './Campo.jsx';
import { useState } from 'react';
import { API_BASE_URL } from '../api/config.js';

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
					Accept: 'application/json',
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
				const primerErrorCampo = json.errors ? Object.values(json.errors).flat()[0] : null;
				setError(primerErrorCampo || json.mensaje || json.message || 'Error al crear la cuenta');
			}
		} catch (err) {
			setError('No se pudo conectar con el servidor');
		} finally {
			setCargando(false);
		}
	};

	return (
		<AuthLayout titulo='Crear cuenta' error={error}>
			<form onSubmit={handleSubmit}>
				<Campo label='Nombre' type='text' value={nombre} onChange={setNombre} maxLength={100} />
				<Campo label='Apellido' type='text' value={apellido} onChange={setApellido} maxLength={100} />
				<Campo label='Ciudad' type='text' value={ciudad} onChange={setCiudad} maxLength={100} />
				<Campo
					label='Teléfono'
					type='tel'
					value={telefono}
					onChange={setTelefono}
					maxLength={20}
					pattern='^\+?[0-9 ]{9,20}$'
				/>
				<Campo label='Correo electrónico' type='email' value={email} onChange={setEmail} maxLength={255} />
				<Campo
					label='Contraseña (mín. 8 caracteres)'
					type='password'
					value={password}
					onChange={setPassword}
					minLength={8}
				/>
				<Campo
					label='Repite la contraseña'
					type='password'
					value={passwordConfirmation}
					onChange={setPasswordConfirmation}
					minLength={8}
				/>
				<button type='submit' className='btn btn-primary btn-wide' disabled={cargando}>
					{cargando ? 'Creando cuenta...' : 'Crear cuenta'}
				</button>
			</form>
		</AuthLayout>
	);
}
