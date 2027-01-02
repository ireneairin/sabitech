import { useState } from 'react';
import CabeceraCharla from '../components/detalle/CabeceraCharla.jsx';
import FichaTecnica from '../components/detalle/FichaTecnica.jsx';
import Proximamente from '../components/Proximamente.jsx';
import { estaLlena } from '../utils.js';
import { API_BASE_URL } from '../api/config.js';

export default function ReservaView({ onNavigate, charla, usuario }) {
	const [reservada, setReservada] = useState(false);
	const [datosReserva, setDatosReserva] = useState(null);
	const [error, setError] = useState('');
	const [cargando, setCargando] = useState(false);

	const handleConfirmarReserva = async () => {
		setError('');
		setCargando(true);
		const token = localStorage.getItem('token');

		try {
			const response = await fetch(`${API_BASE_URL}/reservas`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({ id_charla: charla.id }),
			});

			const json = await response.json();

			if (response.ok) {
				setReservada(true);
				setDatosReserva(json.data); // Aquí viene la reserva guardada en BD con su código QR
			} else {
				setError(json.mensaje || 'No se pudo realizar la reserva');
			}
		} catch (err) {
			setError('Error de conexión con el servidor');
		} finally {
			setCargando(false);
		}
	};

	if (!charla) {
		return (
			<section className='detail-error'>
				<h1>Charla no encontrada</h1>
				<button className='btn btn-primary' onClick={() => onNavigate('charlas')}>
					Volver a las charlas
				</button>
			</section>
		);
	}

	const ocupadas = charla.plazas_ocupadas == null ? null : charla.plazas_ocupadas + (reservada ? 1 : 0);

	return (
		<div className='detail-main'>
			<div className='container'>
				<a className='detail-back' href='charlas.html'>
					← Volver al programa
				</a>
				<CabeceraCharla charla={charla} ocupadas={ocupadas}>
					<button
						className='btn btn-primary'
						disabled={cargando || reservada || estaLlena(charla)}
						onClick={usuario ? handleConfirmarReserva : () => onNavigate('login')}
					>
						{reservada
							? 'Entrada reservada'
							: cargando
								? 'Reservando...'
								: estaLlena(charla)
									? 'Completo'
									: 'Reservar entrada'}
					</button>
				</CabeceraCharla>
				{error && <p role='alert'>{error}</p>}
				{reservada && (
					<p role='status'>Reserva confirmada.{datosReserva?.qr && ` Código de entrada: ${datosReserva.qr}`}</p>
				)}
				<div className='detail-grid'>
					<section className='detail-panel detail-summary'>
						<h2>Resumen de la ponencia</h2>
						<p>{charla.descripcion}</p>
						{/* TODO (Laravel): faltan los puntos clave de cada charla */}
						<h3>
							Puntos clave de la sesión <Proximamente />
						</h3>
					</section>
					<FichaTecnica charla={charla} ocupadas={ocupadas} />
				</div>
				<section className='detail-help'>
					<div>
						<h2>¿Quieres participar en esta charla?</h2>
						<p>Consulta los pasos para reservar una plaza y gestionar tu acreditación.</p>
					</div>
					<a className='btn btn-outline' href='index.html#como-reservar'>
						Cómo reservar una charla ↗
					</a>
				</section>
			</div>
		</div>
	);
}
