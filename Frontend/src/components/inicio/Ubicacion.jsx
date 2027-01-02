export default function Ubicacion() {
	return (
		<section className='section location-section' id='ubicacion'>
			<div className='container location-layout'>
				<div className='location-copy'>
					<span className='kicker'>{' DÓNDE NOS ENCONTRAMOS '}</span>
					<h2>
						<span style={{ color: '#000000' }}>SABITECH en</span> <span>XTART.</span>
					</h2>
					<p>
						{
							'\n              Las jornadas se celebrarán en Valencia, España. La sede y las\n              salas concretas están pendientes de confirmación.\n            '
						}
					</p>
					<div className='location-note'>
						<strong>{'Ubicación orientativa'}</strong>
						<span>
							{
								'\n                El mapa muestra Valencia, no una dirección definitiva del\n                evento.\n              '
							}
						</span>
					</div>
					<a
						className='btn btn-outline'
						href='https://www.openstreetmap.org/search?query=Valencia%2C%20Espa%C3%B1a'
						target='_blank'
						rel='noopener noreferrer'
					>
						{'\n              Ver Valencia en OpenStreetMap ↗\n            '}
					</a>
				</div>
				<div className='map-container'>
					<iframe
						title='Mapa orientativo de Valencia'
						src='https://www.google.com/maps?q=Valencia%2C%20Espa%C3%B1a&output=embed'
						loading='lazy'
						referrerPolicy='no-referrer-when-downgrade'
					></iframe>
					<div className='map-caption'>
						{'\n              Mapa orientativo · Sede exacta por confirmar\n            '}
					</div>
				</div>
			</div>
		</section>
	);
}
