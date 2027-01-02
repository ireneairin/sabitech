export default function SobreNosotros() {
	return (
		<section className='section about' id='nosotros'>
			<div className='container about-grid'>
				<div>
					<span className='kicker'>{'SOBRE SABITECH'}</span>
					<h2>
						<span style={{ color: '#000000' }}>Un lugar donde las ideas se convierten en</span>{' '}
						<span>conexiones reales.</span>
					</h2>
				</div>
				<div>
					<p>
						{
							'\n              SABITECH es una propuesta de jornadas que reúne tecnología,\n              empresa y salud en un mismo espacio.\n            '
						}
					</p>
					<p>
						{
							'\n              La plataforma web permitirá consultar actividades y, en su versión\n              funcional, gestionar reservas y registrar asistencias.\n            '
						}
					</p>
					<a className='btn btn-outline' href='charlas.html'>
						{'\n              Descubrir el programa ↗\n            '}
					</a>
				</div>
			</div>
		</section>
	);
}
