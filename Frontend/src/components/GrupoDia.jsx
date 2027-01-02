import { formatearDia } from '../utils.js';

export default function GrupoDia({ dia, total, children }) {
	return (
		<section className='day-group'>
			<div className='day-header'>
				<h3>{formatearDia(dia)}</h3>
				<span className='day-count'>
					{total} {total === 1 ? 'charla' : 'charlas'}
				</span>
			</div>
			<div className='talks-grid'>{children}</div>
		</section>
	);
}
