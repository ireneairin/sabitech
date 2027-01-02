import { formatearDia } from '../utils.js';

export default function FiltrosCharlas({ dias, dia, setDia, categoria, setCategoria }) {
	return (
		<div className='talk-filters'>
			<div className='filter-control'>
				<label htmlFor='dia'>Día</label>
				<select id='dia' value={dia} onChange={(e) => setDia(e.target.value)}>
					<option value=''>Todos</option>
					{dias.map((d) => (
						<option key={d} value={d}>
							{formatearDia(d)}
						</option>
					))}
				</select>
			</div>
			<div className='filter-control'>
				<label htmlFor='categoria'>Categoría</label>
				<select id='categoria' value={categoria} onChange={(e) => setCategoria(e.target.value)}>
					<option value=''>Todas</option>
					<option>Salud</option>
					<option>Business</option>
					<option>Tech</option>
				</select>
			</div>
		</div>
	);
}
