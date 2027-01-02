const VISTAS = {
	index: 'home',
	charlas: 'charlas',
	detalle: 'charlas',
	login: 'login',
	registro: 'registro',
	faq: 'faq',
};

export function crearManejadorEnlaces(navegar) {
	return (e) => {
		const href = e.target.closest('a')?.getAttribute('href');
		const partes = href?.match(/^(?:([\w-]+)\.html)?(?:\?[^#]*)?(?:#([\w-]*))?$/);
		if (!partes || href === '#') return;
		e.preventDefault();
		const [, pagina, ancla] = partes;
		if (pagina === 'mi-cuenta') navegar(ancla || 'perfil');
		else if (pagina) navegar(VISTAS[pagina] ?? 'home');
		// Espera a que se pinte la vista antes de bajar hasta la sección
		setTimeout(() => {
			const destino = ancla && document.getElementById(ancla);
			if (destino) destino.scrollIntoView({ behavior: 'smooth' });
			else window.scrollTo(0, 0);
		}, 50);
	};
}
