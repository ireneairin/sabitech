import { formatearFecha, recortarHora, estaLlena } from '../utils.js';
import BarraAforo from './BarraAforo.jsx';

export default function CharlaCard({ charla, reservada, cancelando, onReservar, onQR, onCancelar }) {
	return (
		<article className={`talk-card talk--${charla.categoria?.toLowerCase()}`}>
			<div className='talk-top'>
				<span className='talk-category'>{charla.categoria}</span>
				{reservada && <span className='talk-count'>Ya reservada</span>}
			</div>
			<h3>{charla.nombre}</h3>
			<p>{charla.descripcion}</p>
			<div className='talk-details'>
				<span>{charla.ponente}</span>
				<span>
					{formatearFecha(charla.fecha)} · {recortarHora(charla.hora_inicio)} - {recortarHora(charla.hora_fin)}
				</span>
				{charla.sala && <span>Sala: {charla.sala.nombre}</span>}
			</div>
			<BarraAforo charla={charla} />
			<div className='talk-bottom'>
				{reservada ? (
					<>
						<button className='btn btn-outline btn-sm' onClick={onQR}>
							Ver QR
						</button>
						<button className='btn btn-outline btn-sm' disabled={cancelando} onClick={onCancelar}>
							{cancelando ? 'Cancelando...' : 'Cancelar reserva'}
						</button>
					</>
				) : (
					<button className='btn btn-primary btn-sm' disabled={estaLlena(charla)} onClick={onReservar}>
						{estaLlena(charla) ? 'Completo' : 'Reservar plaza'}
					</button>
				)}
			</div>
		</article>
	);
}
