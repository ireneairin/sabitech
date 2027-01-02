import Portada from '../components/inicio/Portada.jsx';
import Areas from '../components/inicio/Areas.jsx';
import GuiaReserva from '../components/inicio/GuiaReserva.jsx';
import Destacadas from '../components/inicio/Destacadas.jsx';
import SobreNosotros from '../components/inicio/SobreNosotros.jsx';
import Ubicacion from '../components/inicio/Ubicacion.jsx';
import Cierre from '../components/inicio/Cierre.jsx';

export default function MainView() {
	return (
		<>
			<Portada />
			<Areas />
			<GuiaReserva />
			<Destacadas />
			<SobreNosotros />
			<Ubicacion />
			<Cierre />
		</>
	);
}
