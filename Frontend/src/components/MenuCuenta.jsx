import { useState } from 'react';

const OPCIONES = [
	['perfil', 'Mi perfil'],
	['mis-charlas', 'Mis charlas'],
	['ajustes', 'Ajustes'],
];

export default function MenuCuenta({ onIr }) {
	const [abierto, setAbierto] = useState(false);

	return (
		<div className='menu-cuenta'>
			<button
				type='button'
				className='btn btn-outline btn-sm'
				aria-expanded={abierto}
				onClick={() => setAbierto(!abierto)}
			>
				Mi cuenta ▾
			</button>
			{abierto && (
				<div className='menu-cuenta__lista'>
					{OPCIONES.map(([vista, texto]) => (
						<button
							key={vista}
							className='link-btn'
							onClick={() => {
								setAbierto(false);
								onIr(vista);
							}}
						>
							{texto}
						</button>
					))}
				</div>
			)}
		</div>
	);
}
