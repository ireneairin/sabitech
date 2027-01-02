export default function AuthLayout({ titulo, error, children }) {
	return (
		<section className='auth-area'>
			<div className='container auth-grid'>
				<div className='auth-intro'>
					<span className='kicker'>{'ESPACIO SABITECH'}</span>
					<h1>
						{'Conecta con lo que '}
						<span>{'viene después.'}</span>
					</h1>
					<p>
						{
							'\n              Accede a tu espacio para consultar tus charlas, visualizar tus\n              acreditaciones y gestionar tus reservas de demostración.\n            '
						}
					</p>
					<div className='auth-decoration' aria-hidden='true'>
						{'S'}
					</div>
				</div>
				<div className='auth-panel'>
					<span className='kicker'>MI CUENTA</span>
					<h2>{titulo}</h2>
					{error && (
						<p role='alert' style={{ color: '#d32f2f' }}>
							{error}
						</p>
					)}
					{children}
				</div>
			</div>
		</section>
	);
}
