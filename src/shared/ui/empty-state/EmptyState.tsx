import './empty-state.sass';

type EmptyStateProps = {
	message: string;
};

const EmptyState = ({ message }: EmptyStateProps) => {
	return <p className='empty-state'>{message}</p>;
};

export default EmptyState;
