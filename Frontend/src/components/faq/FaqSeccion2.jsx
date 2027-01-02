export default function FaqSeccion2() {
	return (
		<section className='section faq-section'>
			<div className='container'>
				<div className='section-head'>
					<div>
						<span className='kicker'>{'TE AYUDAMOS'}</span>
						<h2>
							{'Todo lo que '}
							<span>{'necesitas saber.'}</span>
						</h2>
					</div>
				</div>
				<div className='faq-list'>
					<details>
						<summary>{'¿Qué es SABITECH?'}</summary>
						<p>
							{
								'\n                SABITECH es una propuesta de jornadas relacionadas con la salud,\n                el business y la tecnología.\n              '
							}
						</p>
					</details>
					<details>
						<summary>{'¿Cómo puedo consultar las charlas?'}</summary>
						<p>
							{
								'\n                Puedes entrar en el apartado «Charlas», donde encontrarás las\n                actividades organizadas por fecha y categoría.\n              '
							}
						</p>
					</details>
					<details>
						<summary>{'¿Cómo puedo reservar una plaza?'}</summary>
						<p>
							{
								'\n                Cuando se active el sistema, tendrás que identificarte,\n                seleccionar una charla disponible y confirmar tu reserva.\n              '
							}
						</p>
					</details>
					<details>
						<summary>{'\n                ¿Recibiré una confirmación por correo electrónico?\n              '}</summary>
						<p>
							{
								'\n                El sistema definitivo enviará una confirmación con los datos de\n                la reserva. Esta funcionalidad está pendiente de integración.\n              '
							}
						</p>
					</details>
					<details>
						<summary>{'¿Cómo se registrará mi asistencia?'}</summary>
						<p>
							{
								'\n                La aplicación final utilizará un código QR temporal que cambiará\n                cada 30 segundos y será validado por el servidor.\n              '
							}
						</p>
					</details>
					<details>
						<summary>{'¿Podré cancelar una reserva?'}</summary>
						<p>
							{
								'\n                Sí, la versión final contempla la consulta y cancelación de\n                reservas conforme a las reglas establecidas.\n              '
							}
						</p>
					</details>
					<details>
						<summary>{'¿Dónde se celebrarán las jornadas?'}</summary>
						<p>
							{
								'\n                Las jornadas se realizarán en Valencia. La ubicación exacta\n                todavía no está confirmada. Puedes consultar el mapa orientativo\n                en la sección «Sobre nosotros».\n              '
							}
						</p>
					</details>
					<details>
						<summary>
							{'\n                ¿Qué significan las categorías Salud, Business y Tech?\n              '}
						</summary>
						<p>
							{
								'\n                Salud reúne contenidos de bienestar y tecnología sanitaria.\n                Business se centra en empresas y emprendimiento. Tech incluye\n                desarrollo web e innovación tecnológica.\n              '
							}
						</p>
					</details>
				</div>
				<div className='info-strip'>
					<span>{'¿Quieres descubrir las actividades disponibles?'}</span>
					<a className='btn btn-primary' href='charlas.html'>
						{'Ver programa de charlas ↗'}
					</a>
				</div>
			</div>
		</section>
	);
}
