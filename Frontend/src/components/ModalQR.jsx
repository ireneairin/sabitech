import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Modal from './Modal.jsx';
import { formatearFecha, recortarHora } from '../utils.js';

const API = 'http://localhost:8080/api';

export default function ModalQR({ charla, cerrarModal }) {
	const [token, setToken] = useState(null);
	const [mensaje, setMensaje] = useState('Cargando...');

	useEffect(() => {
		async function pedirQr() {
			try {
				const res = await fetch(`${API}/charlas/${charla.id}/qr`, {
					headers: {
						Accept: 'application/json',
						Authorization: `Bearer ${localStorage.getItem('token')}`,
					},
				});
				const datos = await res.json();
				setToken(res.ok ? datos.token : null);
				setMensaje(datos.mensaje);
			} catch {
				setToken(null);
				setMensaje('No se ha podido conectar con el servidor');
			}
		}

		pedirQr();
		const intervalo = setInterval(pedirQr, 30000);
		return () => clearInterval(intervalo);
	}, [charla.id]);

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
				{token ? (
					<QRCodeSVG value={token} size={300} style={{ width: '100%', height: 'auto' }} />
				) : (
					<p style={{ color: '#64748b', margin: 0 }}>{mensaje}</p>
				)}
			</div>
			<p style={{ color: '#94a3b8', fontSize: '0.8rem', margin: '12px 0 0 0' }}>
				QR accesible 15 minutos antes de la charla.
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