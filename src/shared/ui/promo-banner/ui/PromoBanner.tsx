import { CrownIcon } from '@/shared/ui/icons';
import { Button } from '@/shared/ui/button';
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
			<Button>Улучшить</Button>
		</div>
	);
};

export default PromoBanner;
