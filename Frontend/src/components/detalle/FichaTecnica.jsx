import Proximamente from '../Proximamente.jsx';
import { claveDia, recortarHora } from '../../utils.js';

export default function FichaTecnica({ charla, ocupadas }) {
	const aforo = charla.sala?.aforo;
	const hayDatos = aforo && ocupadas != null;
	const porcentaje = hayDatos ? Math.round((ocupadas / aforo) * 100) : 0;
	const datos = [
		['Jornada', new Date(`${claveDia(charla.fecha)}T00:00`).toLocaleDateString('es-ES', { dateStyle: 'long' })],
		['Horario', `${recortarHora(charla.hora_inicio)} – ${recortarHora(charla.hora_fin)}`],
		['Ubicación', charla.sala?.nombre ?? 'Sala por confirmar'],
		['Categoría', charla.categoria],
	];

	return (
		<aside className='detail-panel detail-technical'>
			<h2>Ficha técnica y aforo</h2>
			<dl className='detail-data'>
				{datos.map(([nombre, valor]) => (
					<div key={nombre}>
						<dt>{nombre}</dt>
						<dd>{valor}</dd>
					</div>
				))}
			</dl>
			<div className='availability-card'>
				<div className='availability-heading'>
					<span>Disponibilidad</span>
					<strong>{hayDatos ? `${aforo - ocupadas} plazas libres` : <Proximamente />}</strong>
				</div>
				<div id='detail-progress' className='availability-progress'>
					<span id='detail-progress-bar' style={{ width: `${porcentaje}%` }}></span>
				</div>
				{hayDatos && (
					<p>
						{ocupadas} inscritos de {aforo} plazas ({porcentaje}%)
					</p>
				)}
			</div>
		</aside>
	);
}
