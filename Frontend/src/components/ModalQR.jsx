import Modal from './Modal.jsx';
import qr from '../assets/QR_pruebas.png';
import { formatearFecha, recortarHora } from '../utils.js';

export default function ModalQR({ charla, cerrarModal }) {
	return (
		<Modal titulo='Tu entrada' onClose={cerrarModal}>
			<p style={{ margin: '0 0 4px 0', color: '#0f172a', fontWeight: 600 }}>{charla.nombre}</p>
			<p style={{ margin: '0 0 20px 0', color: '#64748b', fontSize: '0.9rem' }}>
				{formatearFecha(charla.fecha)} · {recortarHora(charla.hora_inicio)} - {recortarHora(charla.hora_fin)}
			</p>

			<div
				style={{
					maxWidth: '334px',
					margin: '0 auto',
					boxSizing: 'border-box',
					padding: '16px',
					border: '1px solid #e2e8f0',
					borderRadius: '12px',
					backgroundColor: '#fff',
				}}
			>
				<img src={qr} alt='QR de prueba' className='qr-img' />
			</div>
			<p style={{ color: '#94a3b8', fontSize: '0.8rem', margin: '12px 0 0 0' }}>
				Escanea el QR al momento de acceder a la charla.
			</p>

			<button
				onClick={cerrarModal}
				style={{
					marginTop: '20px',
					width: '100%',
					padding: '10px 16px',
					backgroundColor: '#2563eb',
					color: '#fff',
					border: 'none',
					borderRadius: '8px',
					fontWeight: 600,
					cursor: 'pointer',
				}}
			>
				Cerrar
			</button>
		</Modal>
	);
}
