const PESTANAS = [
	['perfil', 'Mi cuenta'],
	['mis-charlas', 'Mis charlas'],
	['ajustes', 'Ajustes'],
];

export default function BarraCuenta({ usuario, seccion, onNavigate }) {
	return (
		<aside className='account-sidebar'>
			<div className='account-profile'>
				<span className='account-avatar'>{usuario.nombre?.[0]}</span>
				<h2>{usuario.nombre}</h2>
				<p>{usuario.email}</p>
			</div>
			<nav aria-label='Secciones de mi cuenta'>
				{PESTANAS.map(([vista, texto]) => (
					<a
						key={vista}
						href={`mi-cuenta.html#${vista}`}
						className={seccion === vista ? 'active' : undefined}
						aria-current={seccion === vista ? 'page' : undefined}
					>
						{texto}
					</a>
				))}
			</nav>
		</aside>
	);
}
