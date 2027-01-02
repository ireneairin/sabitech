export default function Footer() {
	return (
		<footer className='footer'>
			<div className='container footer-grid'>
				<div>
					<img className='footer-logo' src='assets/logo-sabitech.png' alt='SABITECH' />
					<p>
						{
							'\n            Conectamos ideas, personas y oportunidades mediante jornadas de\n            salud, business y tecnología.\n          '
						}
					</p>
				</div>
				<div>
					<h3>{'Explorar'}</h3>
					<a href='index.html'>{'Inicio'}</a>
					<a href='charlas.html'>{'Programa de charlas'}</a>
					<a href='index.html#nosotros'>{'Sobre nosotros'}</a>
					<a href='faq.html'>{'Preguntas frecuentes'}</a>
				</div>
				<div>
					<h3>{'Tu cuenta'}</h3>
					<a href='login.html'>{'Iniciar sesión'}</a>
					<a href='registro.html'>{'Registrarse'}</a>
				</div>
				<div>
					<h3>{'Localización'}</h3>
					<p>{'Valencia · España'}</p>
					<p>{'Proyecto académico · 2.º DAW'}</p>
				</div>
			</div>
			<div className='container footer-bottom'>
				<span>{'© 2026 SABITECH · XTART'}</span>
				<span>{'Diseñado para todos los dispositivos'}</span>
			</div>
		</footer>
	);
}
