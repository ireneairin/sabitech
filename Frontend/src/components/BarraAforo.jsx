import Proximamente from './Proximamente.jsx';

export default function BarraAforo({ charla }) {
	const aforo = charla.sala?.aforo;
	const ocupadas = charla.plazas_ocupadas;

	// TODO (Laravel): sin plazas_ocupadas no se puede saber cuántas reservas hay de todas las cuentas
	if (!aforo || ocupadas == null) {
		return (
			<p className='aforo'>
				Aforo: {aforo ?? 'por confirmar'} · Plazas ocupadas <Proximamente />
			</p>
		);
	}

	return (
		<div className='aforo'>
			<span>
				{ocupadas} de {aforo} plazas ocupadas
			</span>
			<progress max={aforo} value={ocupadas} />
		</div>
	);
}
