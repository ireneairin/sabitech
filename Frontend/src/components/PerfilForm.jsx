import Proximamente from './Proximamente.jsx';

const CAMPOS = [
	['nombre', 'Nombre'],
	['apellido', 'Apellido'],
	['ciudad', 'Ciudad'],
	['telefono', 'Teléfono'],
	['email', 'Correo electrónico'],
];

export default function PerfilForm({ usuario }) {
	// TODO: guardar cambios y foto de perfil (falta el endpoint para actualizar el usuario)
	return (
		<div className='auth-panel'>
			<h2>Datos personales</h2>
			{CAMPOS.map(([clave, etiqueta]) => (
				<div className='field' key={clave}>
					<label>
						{etiqueta}
						<input value={usuario[clave] ?? ''} readOnly />
					</label>
				</div>
			))}
			<button className='btn btn-outline' disabled>
				Cambiar foto
			</button>{' '}
			<button className='btn btn-primary' disabled>
				Guardar cambios
			</button>{' '}
			<Proximamente />
		</div>
	);
}
