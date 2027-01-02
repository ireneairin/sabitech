export default function Enlace({ onClick, children, ...props }) {
	return (
		<a
			href='#'
			{...props}
			onClick={(e) => {
				e.preventDefault();
				onClick();
			}}
		>
			{children}
		</a>
	);
}
