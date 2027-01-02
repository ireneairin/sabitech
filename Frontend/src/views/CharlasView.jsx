import BannerCharlas from '../components/BannerCharlas.jsx';
import { useEffect, useState } from 'react';
import { list } from '../api/charlaApi.js';
import FiltrosCharlas from '../components/FiltrosCharlas.jsx';
import GrupoDia from '../components/GrupoDia.jsx';
import { claveDia } from '../utils.js';
import CharlaCard from '../components/CharlaCard.jsx';
import ModalQR from '../components/ModalQR.jsx';
import ModalCancelar from '../components/ModalCancelar.jsx';
import { API_BASE_URL } from '../api/config.js';

export default function CharlasView({ onNavigate, onSelectCharla, usuario, soloMisCharlas = false }) {
	const [charlas, setCharlas] = useState([]);
	const [misReservas, setMisReservas] = useState([]);
	const [cargando, setCargando] = useState(true);
	const [error, setError] = useState(null);
	const [modal, setModal] = useState(null);
	const [categoria, setCategoria] = useState('');
	const [dia, setDia] = useState('');

	// Estados botón cancelar reserva
	const [cancelandoId, setCancelandoId] = useState(null);
	const [errorCancelar, setErrorCancelar] = useState('');

	// Cargar todas las charlas
	useEffect(() => {
		let cancelado = false;
		async function cargarCharlas() {
			try {
				const datos = await list();
				if (!cancelado) setCharlas(datos);
			} catch (e) {
				if (!cancelado) setError(e.message || 'No se pudo conectar con el servidor');
			} finally {
				if (!cancelado) setCargando(false);
			}
		}
		cargarCharlas();
		return () => {
			cancelado = true;
		};
	}, []);

	// Cargar reservas del usuario desde Laravel ( /api/mis-reservas)
	useEffect(() => {
		if (!usuario) {
			setMisReservas([]);
			return;
		}
		const token = localStorage.getItem('token');
		fetch(`${API_BASE_URL}/mis-reservas`, {
			headers: {
				Authorization: `Bearer ${token}`,
				Accept: 'application/json',
			},
		})
			.then((res) => (res.ok ? res.json() : Promise.reject()))
			.then((json) => setMisReservas(json.data || []))
			.catch(() => setMisReservas([]));
	}, [usuario, soloMisCharlas]);

	// Devuelve la reserva (con su id) de una charla, o undefined si no está reservada
	const reservaDeCharla = (idCharla) =>
		misReservas.find((r) => Number(r.id_charla ?? r.charla?.id) === Number(idCharla));

	const estaReservada = (idCharla) => Boolean(reservaDeCharla(idCharla));

	const abrirModal = (tipo, charla) => {
		setErrorCancelar('');
		setModal({ tipo, charla });
	};

	// No dejamos cerrar mientras se está cancelando
	const cerrarModal = () => {
		if (cancelandoId !== null) return;
		setModal(null);
		setErrorCancelar('');
	};

	// Se ejecuta al pulsar "Sí, cancelar" dentro del popup
	const confirmarCancelacion = async () => {
		const idCharla = modal.charla.id;
		const reserva = reservaDeCharla(idCharla);
		if (!reserva) {
			setModal(null);
			return;
		}

		setErrorCancelar('');
		setCancelandoId(idCharla);
		const token = localStorage.getItem('token');

		try {
			const response = await fetch(`${API_BASE_URL}/reservas/${reserva.id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({ estado: 'cancelada' }),
			});
			const json = await response.json();

			if (response.ok) {
				// Solo si el servidor confirma, la quitamos y cerramos el popup
				setMisReservas((prev) => prev.filter((r) => r.id !== reserva.id));
				// Al cancelar queda una plaza libre
				setCharlas((prev) =>
					prev.map((c) =>
						c.id === idCharla && c.plazas_ocupadas != null ? { ...c, plazas_ocupadas: c.plazas_ocupadas - 1 } : c,
					),
				);
				setModal(null);
			} else {
				setErrorCancelar(json.mensaje || 'No se pudo cancelar la reserva.');
			}
		} catch {
			setErrorCancelar('Error de conexión con el servidor.');
		} finally {
			setCancelandoId(null);
		}
	};

	if (cargando) return <p className='container section'>Cargando ponencias...</p>;

	const charlasAMostrar = charlas
		.filter((c) => !soloMisCharlas || estaReservada(c.id))
		.filter((c) => !categoria || c.categoria === categoria)
		.filter((c) => !dia || claveDia(c.fecha) === dia);

	const dias = [...new Set(charlas.map((c) => claveDia(c.fecha)))].sort();

	return (
		<>
			{soloMisCharlas ? null : <BannerCharlas />}
			<section className='section program-section'>
				<div className='container'>
					{error && <p role='alert'>{error}</p>}
					<FiltrosCharlas {...{ dias, dia, setDia, categoria, setCategoria }} />
					{charlasAMostrar.length === 0 && <p>No hay charlas que mostrar.</p>}
					{charlasAMostrar.length === 0 && soloMisCharlas && (
						<button className='btn btn-primary' onClick={() => onNavigate('charlas')}>
							Ver todas las charlas
						</button>
					)}
					{dias.map((d) => {
						const delDia = charlasAMostrar.filter((c) => claveDia(c.fecha) === d);
						if (delDia.length === 0) return null;
						return (
							<GrupoDia key={d} dia={d} total={delDia.length}>
								{delDia.map((charla) => (
									<CharlaCard
										key={charla.id}
										charla={charla}
										reservada={estaReservada(charla.id)}
										cancelando={cancelandoId === charla.id}
										onReservar={() => onSelectCharla(charla)}
										onQR={() => abrirModal('qr', charla)}
										onCancelar={() => abrirModal('cancelar', charla)}
									/>
								))}
							</GrupoDia>
						);
					})}
				</div>
			</section>
			{modal?.tipo === 'qr' && <ModalQR charla={modal.charla} cerrarModal={cerrarModal} />}
			{modal?.tipo === 'cancelar' && (
				<ModalCancelar charla={modal.charla} {...{ cerrarModal, cancelandoId, errorCancelar, confirmarCancelacion }} />
			)}
		</>
	);
}
