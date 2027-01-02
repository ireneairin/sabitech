import Proximamente from '../Proximamente.jsx';

export default function CabeceraCharla({ charla, ocupadas, children }) {
	const iniciales = charla.ponente
		?.split(' ')
		.slice(0, 2)
		.map((parte) => parte[0])
		.join('');

	return (
		<section className='detail-hero'>
			<div className='detail-hero-top'>
				<span className='detail-category'>{charla.categoria}</span>
				<span className='detail-code'>
					{charla.categoria?.slice(0, 2).toUpperCase()}-{100 + charla.id}
				</span>
				<span className='detail-capacity'>
					Aforo: {ocupadas ?? '—'} / {charla.sala?.aforo ?? '—'}
				</span>
			</div>
			<h1>{charla.nombre}</h1>
			<div className='detail-hero-bottom'>
				<div className='detail-speaker'>
					<span className='speaker-avatar' aria-hidden='true'>
						{iniciales}
					</span>
					<div>
						<strong>{charla.ponente}</strong>
						{/* TODO (Laravel): falta el cargo del ponente */}
						<span>
							Cargo <Proximamente />
						</span>
					</div>
				</div>
				<div className='detail-hero-action'>
					<div className='reservation-actions'>{children}</div>
				</div>
			</div>
		</section>
	);
}
