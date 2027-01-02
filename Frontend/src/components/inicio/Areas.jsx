export default function Areas() {
	return (
		<section className='section intro'>
			<div className='container'>
				<div className='section-head'>
					<div>
						<span className='kicker'>{'ÁREAS DE INTERÉS'}</span>
						<h2>
							<span style={{ color: '#000000' }}>Tres ámbitos.</span> <span>{'Infinitas posibilidades.'}</span>
						</h2>
					</div>
					<p>
						{
							'\n              Explora contenidos pensados para acercar las tendencias actuales a\n              estudiantes, profesionales y empresas.\n            '
						}
					</p>
				</div>
				<div className='topics'>
					<a className='topic' href='charlas.html#salud'>
						<span className='topic-icon' aria-hidden='true'>
							{'✚'}
						</span>
						<h3>{'Salud'}</h3>
						<p>
							{'\n                Innovación para mejorar el bienestar y los servicios sanitarios.\n              '}
						</p>
						<span className='topic-link'>{'Explorar área ↗'}</span>
					</a>
					<a className='topic' href='charlas.html#business'>
						<span className='topic-icon' aria-hidden='true'>
							{'▥'}
						</span>
						<h3>{'Business'}</h3>
						<p>
							{
								'\n                Transformación digital, emprendimiento y nuevos modelos de\n                negocio.\n              '
							}
						</p>
						<span className='topic-link'>{'Explorar área ↗'}</span>
					</a>
					<a className='topic' href='charlas.html#tech'>
						<span className='topic-icon' aria-hidden='true'>
							{'⌘'}
						</span>
						<h3>{'Tech'}</h3>
						<p>
							{
								'\n                Inteligencia artificial, desarrollo web y tecnologías\n                emergentes.\n              '
							}
						</p>
						<span className='topic-link'>{'Explorar área ↗'}</span>
					</a>
				</div>
			</div>
		</section>
	);
}
