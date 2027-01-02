export default function GuiaReserva() {
	return (
		<section className='section booking-guide' id='como-reservar'>
			<div className='container'>
				<div className='section-head'>
					<div>
						<span className='kicker'>{'GUÍA DE ASISTENCIA'}</span>
						<h2>
							<span style={{ color: '#000000' }}>Cómo reservar.</span> <span>Tu guía de asistencia.</span>
						</h2>
					</div>
					<p>
						{
							'\n              Conoce los pasos previstos para conseguir tu plaza cuando se\n              active el sistema de reservas.\n            '
						}
					</p>
				</div>
				<ol className='steps-grid'>
					<li className='step-card'>
						<span className='step-icon' aria-hidden='true'>
							{'⌕'}
						</span>
						<span className='step-number'>{'PASO 01'}</span>
						<h3>{'Explora el programa'}</h3>
						<p>
							{
								'\n                Consulta las charlas y utiliza los filtros de Salud, Business y\n                Tech para encontrar la actividad que te interese.\n              '
							}
						</p>
						<a href='charlas.html'>{'Consultar charlas ↗'}</a>
					</li>
					<li className='step-card'>
						<span className='step-icon' aria-hidden='true'>
							{'♙'}
						</span>
						<span className='step-number'>{'PASO 02'}</span>
						<h3>{'Identifícate'}</h3>
						<p>
							{
								'\n                Accede con tu cuenta o regístrate para poder solicitar una plaza\n                en las jornadas.\n              '
							}
						</p>
						<a href='registro.html'>{'Ver registro ↗'}</a>
					</li>
					<li className='step-card'>
						<span className='step-icon' aria-hidden='true'>
							{'▣'}
						</span>
						<span className='step-number'>{'PASO 03'}</span>
						<h3>{'Reserva y confirma'}</h3>
						<p>
							{
								'\n                Selecciona una charla disponible y recibe la confirmación\n                correspondiente por correo electrónico.\n              '
							}
						</p>
						<span className='step-status'>{' Pendiente de integración '}</span>
					</li>
					<li className='step-card'>
						<span className='step-icon' aria-hidden='true'>
							{'▦'}
						</span>
						<span className='step-number'>{'PASO 04'}</span>
						<h3>{'Accede con tu QR'}</h3>
						<p>
							{
								'\n                El personal validará tu acreditación mediante un código QR\n                temporal que cambiará cada 30 segundos.\n              '
							}
						</p>
						<span className='step-status'>{' Pendiente de integración '}</span>
					</li>
				</ol>
			</div>
		</section>
	);
}
