export default function Portada() {
	return (
		<section className='hero'>
			<div className='container hero-layout'>
				<div className='hero-content'>
					<span className='eyebrow'>
						<span className='dot'></span>
						{'\n              EVENTOS · VALENCIA\n            '}
					</span>
					<h1>
						<span style={{ color: '#FFFFFF' }}>El futuro se construye</span> <span>conectando ideas.</span>
					</h1>
					<p className='hero-lead'>
						{
							'\n              Un espacio para aprender, compartir y descubrir nuevas\n              oportunidades en salud, business y tecnología.\n            '
						}
					</p>
					<div className='hero-buttons'>
						<a className='btn btn-primary' href='charlas.html'>
							{'\n                Explorar las charlas ↗\n              '}
						</a>
						<a className='btn btn-ghost' href='#nosotros'>
							{' Conoce SABITECH → '}
						</a>
					</div>
					<div className='hero-meta'>
						<span>{'Charlas y ponencias'}</span>
						<span>{'Comunidad profesional'}</span>
						<span>{'Nuevas ideas'}</span>
					</div>
				</div>
				<div className='hero-art sbt-hero' role='group' aria-label='SABITECH: Salud, Business y Tech'>
					<div className='sbt-orbit sbt-orbit--outer' aria-hidden='true'></div>
					<div className='sbt-orbit sbt-orbit--inner' aria-hidden='true'></div>
					<div className='sbt-cards'>
						<div className='sbt-card sbt-card--salud' aria-label='Salud'>
							<span>{'S'}</span>
						</div>
						<div className='sbt-card sbt-card--business' aria-label='Business'>
							<span>{'B'}</span>
						</div>
						<div className='sbt-card sbt-card--tech' aria-label='Tech'>
							<span>{'T'}</span>
						</div>
					</div>
					<a className='sbt-pill sbt-pill--salud' href='charlas.html#salud' aria-label='Explorar charlas de Salud'>
						{'\n              SALUD '}
						<span aria-hidden='true'>{'↗'}</span>
					</a>
					<a
						className='sbt-pill sbt-pill--business'
						href='charlas.html#business'
						aria-label='Explorar charlas de Business'
					>
						{'\n              BUSINESS '}
						<span aria-hidden='true'>{'↗'}</span>
					</a>
					<a className='sbt-pill sbt-pill--tech' href='charlas.html#tech' aria-label='Explorar charlas de Tech'>
						{'\n              TECH '}
						<span aria-hidden='true'>{'↗'}</span>
					</a>
				</div>
			</div>
		</section>
	);
}
