import type { PositionIndicatorProps } from '@/shared/ui/position-indicator/model/types';
import './position-indicator.sass';

const PositionIndicator = ({ position, size = 10 }: PositionIndicatorProps) => {
	return (
		<span
			className={`position-indicator position-indicator--${position}`}
			style={{ width: size, height: size }}
		/>
	);
};

export default PositionIndicator;
