import Proximamente from './Proximamente.jsx';

export default function AjustesPanel() {
	return (
		<div className='auth-panel'>
			{/* TODO: cambiar contraseña (falta el endpoint) */}
			<h2>
				Cambiar contraseña <Proximamente />
			</h2>
			{['Contraseña actual', 'Nueva contraseña', 'Repite la nueva contraseña'].map((etiqueta) => (
				<div className='field' key={etiqueta}>
					<label>
						{etiqueta}
						<input type='password' disabled />
					</label>
				</div>
			))}
			<button className='btn btn-primary' disabled>
				Actualizar contraseña
			</button>

			{/* TODO: guardar las preferencias de notificaciones */}
			<h2>
				Notificaciones <Proximamente />
			</h2>
			<label>
				<input type='checkbox' disabled /> Recibir avisos por correo
			</label>

			{/* TODO: eliminar la cuenta, con confirmación previa */}
			<h2>
				Eliminar cuenta <Proximamente />
			</h2>
			<button className='btn btn-outline' disabled>
				Eliminar mi cuenta
			</button>
		</div>
	);
}
