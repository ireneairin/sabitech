export function recortarHora(hora) {
	return hora ? hora.slice(0, 5) : '';
}

export function formatearFecha(fecha) {
	return new Date(fecha).toLocaleDateString('es-ES', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
	});
}

export function estaLlena(charla) {
	return Boolean(charla.sala?.aforo) && charla.plazas_ocupadas >= charla.sala.aforo;
}

// Devuelve solo 'AAAA-MM-DD', que sirve para filtrar y agrupar
export function claveDia(fecha) {
	return String(fecha).slice(0, 10);
}

export function formatearDia(dia) {
	return new Date(`${dia}T00:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
}
