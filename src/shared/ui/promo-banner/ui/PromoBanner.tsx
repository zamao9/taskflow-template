import { CrownIcon } from '@/shared/ui/icons';
import { Button } from '@/shared/ui/button';
import useMediaQuery from '@/shared/lib/hooks/use-media-query';
import './promo-banner.sass';

const PromoBanner = () => {
	const isDesktop = useMediaQuery('(min-width: 992px)');
	const Tag = isDesktop ? 'div' : 'button';

	const handleClick = () => {
		// В будущем здесь будет логика перехода на Pro
	};

	return (
		<Tag
			className='promo-banner'
			onClick={!isDesktop ? handleClick : undefined}
			{...(!isDesktop ? { type: 'button' as const } : {})}
		>
			<CrownIcon width={32} height={32} className='promo-banner__icon' />
			{isDesktop && (
				<div className='promo-banner__offer'>
					<span className='title'>Pro версия</span>
					<p className='promo-banner__text'>Больше возможностей для&nbsp;вашей команды</p>
				</div>
			)}

			{/* Кнопка подписки */}
			{isDesktop && <Button onClick={handleClick}>Улучшить</Button>}
		</Tag>
	);
};

export default PromoBanner;
