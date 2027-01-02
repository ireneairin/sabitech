export default function Campo({ label, onChange, ...props }) {
	return (
		<div className='field'>
			<label>
				{label}
				<input {...props} onChange={(e) => onChange(e.target.value)} required />
			</label>
		</div>
	);
}
