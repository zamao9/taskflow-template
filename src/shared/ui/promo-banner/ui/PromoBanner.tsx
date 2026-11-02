import { Button } from '../../button';
import CrownIcon from '../../icons/CrownIcon';
import './promo-banner.sass';

const PromoBanner = () => {
	return (
		<div className='promo-banner'>
			<CrownIcon width={32} height={32} />
			<div className='promo-banner__offer'>
				<span className='title'>Pro версия</span>
				<p className='promo-banner__text'>Больше возможностей для&nbsp;вашей команды</p>
			</div>

			{/* Кнопка подписки */}
			<Button disabled>Улучшить</Button>
		</div>
	);
};

export default PromoBanner;
