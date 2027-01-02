import BannerCuenta from '../components/BannerCuenta.jsx';
import BarraCuenta from '../components/BarraCuenta.jsx';
import PerfilForm from '../components/PerfilForm.jsx';
import AjustesPanel from '../components/AjustesPanel.jsx';
import Charlas from './CharlasView.jsx';

export default function MiCuentaView({ seccion, usuario, onNavigate, onSelectCharla }) {
	return (
		<>
			<BannerCuenta />
			<section className='section account-section'>
				<div className='container account-layout'>
					<BarraCuenta {...{ usuario, seccion, onNavigate }} />
					<div className='account-main'>
						{seccion === 'perfil' && <PerfilForm usuario={usuario} />}
						{seccion === 'ajustes' && <AjustesPanel />}
						{seccion === 'mis-charlas' && <Charlas soloMisCharlas {...{ usuario, onNavigate, onSelectCharla }} />}
					</div>
				</div>
			</section>
		</>
	);
}
