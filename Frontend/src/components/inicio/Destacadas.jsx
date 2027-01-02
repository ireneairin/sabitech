export default function Destacadas() {
	return (
		<section className='section featured'>
			<div className='container'>
				<div className='section-head'>
					<div>
						<span className='kicker'>{'PROGRAMA'}</span>
						<h2>
							<span style={{ color: '#000000' }}>Descubre las</span> <span>próximas charlas.</span>
						</h2>
					</div>
					<a className='inline-link' href='charlas.html'>
						{'\n              Consultar todo el programa ↗\n            '}
					</a>
				</div>
				<div className='feature-grid'>
					<article className='feature-main'>
						<span className='pill'>{' CHARLA DESTACADA · EJEMPLO '}</span>
						<div className='feature-content'>
							<span>{' TECH / INTELIGENCIA ARTIFICIAL '}</span>
							<h3>{'Inteligencia artificial aplicada al desarrollo web'}</h3>
							<p>
								{
									'\n                  Descubre cómo integrar herramientas de inteligencia artificial\n                  en proyectos digitales de forma responsable.\n                '
								}
							</p>
							<a className='btn btn-white' href='detalle.html?id=tech-ia'>
								{'\n                  Ver información ↗\n                '}
							</a>
						</div>
						<span className='feature-shape' aria-hidden='true'>
							{' SBT '}
						</span>
					</article>
					<div className='feature-side'>
						<article>
							<span className='tiny'>{' BUSINESS · EJEMPLO '}</span>
							<h3>{'Transformación digital para empresas'}</h3>
							<p>
								{
									'\n                  Procesos, oportunidades y nuevos retos para el mundo\n                  empresarial.\n                '
								}
							</p>
							<a href='detalle.html?id=business-transformacion'>
								{'\n                  Ver charla ↗\n                '}
							</a>
						</article>
						<article>
							<span className='tiny'>{' SALUD · EJEMPLO '}</span>
							<h3>{'Salud conectada y tecnología'}</h3>
							<p>{'Innovación tecnológica con las personas en el centro.'}</p>
							<a href='detalle.html?id=salud-datos'>{' Ver charla ↗ '}</a>
						</article>
					</div>
				</div>
				<p className='demo-note'>
					{
						'\n            Las charlas mostradas son ejemplos y se sustituirán por los datos\n            oficiales.\n          '
					}
				</p>
			</div>
		</section>
	);
}
