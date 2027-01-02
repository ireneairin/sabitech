import { useState } from 'react';
import MenuCuenta from './MenuCuenta.jsx';
import Enlace from './Enlace.jsx';

export default function Navbar({ currentView, onNavigate, usuario, onLogout, cerrandoSesion }) {
	// Solo se usa en pantallas estrechas (menú hamburguesa)
	const [menuAbierto, setMenuAbierto] = useState(false);

	// Navegar y cerrar el menú desplegable
	const ir = (vista) => {
		setMenuAbierto(false);
		onNavigate(vista);
	};

	// Función inteligente para manejar el click de "Sobre nosotros"
	const handleSobreNosotrosClick = () => {
		setMenuAbierto(false);
		if (currentView !== 'home') {
			onNavigate('home');
			setTimeout(() => {
				document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' });
			}, 100);
		} else {
			document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' });
		}
	};

	const abierto = menuAbierto ? 'is-open' : '';
	const link = (vista, texto) => (
		<Enlace onClick={() => ir(vista)} aria-current={currentView === vista ? 'page' : undefined}>
			{texto}
		</Enlace>
	);

	return (
		<header className='site-header'>
			<div className='container nav'>
				<Enlace className='brand' onClick={() => ir('home')}>
					<img src='/assets/logo-sabitech.png' alt='SABITECH' />
				</Enlace>
				<button
					type='button'
					className='btn btn-outline btn-sm menu-btn'
					aria-expanded={menuAbierto}
					onClick={() => setMenuAbierto(!menuAbierto)}
				>
					Menú
				</button>
				<nav className={abierto}>
					{link('home', 'Inicio')}
					{link('charlas', 'Charlas')}

					<Enlace onClick={handleSobreNosotrosClick}>Sobre nosotros</Enlace>
				</nav>
				<div className={`nav-cta ${abierto}`}>
					{usuario ? (
						<>
							<span>Hola, {usuario.nombre}</span>
							<MenuCuenta onIr={ir} />
							<button
								className='btn btn-outline btn-sm'
								disabled={cerrandoSesion}
								onClick={() => {
									setMenuAbierto(false);
									onLogout();
								}}
							>
								{cerrandoSesion ? 'Cerrando sesión...' : 'Cerrar sesión'}
							</button>
						</>
					) : (
						<>
							<button className='btn btn-outline btn-sm' onClick={() => ir('login')}>
								Acceder
							</button>
							<button className='btn btn-primary btn-sm' onClick={() => ir('registro')}>
								Crear cuenta
							</button>
						</>
					)}
				</div>
			</div>
		</header>
	);
}
