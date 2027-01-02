import Modal from './Modal.jsx';

export default function ModalCancelar({ charla, cerrarModal, cancelandoId, errorCancelar, confirmarCancelacion }) {
	return (
		<Modal titulo='Cancelar reserva' onClose={cerrarModal}>
			<p style={{ color: '#334155', margin: '0 0 8px 0' }}>
				¿Seguro que quieres cancelar tu reserva de <strong>{charla.nombre}</strong>?
			</p>
			<p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
				Se liberará tu plaza. Podrás volver a reservar más adelante.
			</p>

			{errorCancelar && (
				<div
					style={{
						color: '#dc2626',
						backgroundColor: '#fef2f2',
						border: '1px solid #fecaca',
						padding: '10px 14px',
						borderRadius: '8px',
						marginTop: '16px',
						fontWeight: 500,
						fontSize: '0.9rem',
					}}
				>
					{errorCancelar}
				</div>
			)}

			<div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
				<button
					onClick={cerrarModal}
					disabled={cancelandoId !== null}
					style={{
						flex: 1,
						padding: '10px 16px',
						background: '#fff',
						color: '#334155',
						border: '1px solid #cbd5e1',
						borderRadius: '8px',
						fontWeight: 600,
						cursor: 'pointer',
					}}
				>
					Volver
				</button>
				<button
					onClick={confirmarCancelacion}
					disabled={cancelandoId !== null}
					style={{
						flex: 1,
						padding: '10px 16px',
						background: '#dc2626',
						color: '#fff',
						border: 'none',
						borderRadius: '8px',
						fontWeight: 600,
						cursor: cancelandoId !== null ? 'not-allowed' : 'pointer',
					}}
				>
					{cancelandoId !== null ? 'Cancelando...' : 'Sí, cancelar'}
				</button>
			</div>
		</Modal>
	);
}
