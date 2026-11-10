import './empty-state.sass';

type EmptyStateProps = {
	message: string;
};

const EmptyState = ({ message }: EmptyStateProps) => {
	return (
		<div className='empty-state'>
			<p className='empty-state__message'>{message}</p>
		</div>
	);
};

export default EmptyState;
