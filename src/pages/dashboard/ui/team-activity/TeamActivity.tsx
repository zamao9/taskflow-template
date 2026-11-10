import { Avatar } from '@/shared/ui/avatar';
import { formatTeamActivityDate, mockTeamActivity } from '@/entities/team-activity';
import { Fragment } from 'react/jsx-runtime';
import { EmptyState } from '@/shared/ui/empty-state';
import { usePagination } from '@/shared/lib/hooks/usePagination';
import { Pagination } from '@/shared/ui/pagination';
import './team-activity.sass';

const TeamActivity = () => {
	const { currentPage, totalPages, paginatedItems, setCurrentPage } = usePagination(
		mockTeamActivity,
		5,
	);

	return (
		<div className='team-activity'>
			{/* Хэдер активности */}
			<div className='team-activity__header'>
				<h2 className='title subtitle'>Активность</h2>
			</div>

			{/* Разделительная линия */}
			<div className='dividing-line'></div>

			{mockTeamActivity.length > 0 ? (
				// Список активности
				<ul className='team-activity__list'>
					{/* Элемент списка */}
					{paginatedItems.map((element, index) => (
						<Fragment key={element.id}>
							<li className='team-activity__item'>
								{/* Аватарка */}
								<Avatar src={element.avatar} alt={element.userName} size={32} />

								{/* Описание */}
								<p className='team-activity__description'>
									{/* Имя члена команды */}
									<span className='team-activity__user-name'>{element.userName} </span>
									{element.description}
								</p>

								{/* Время активности */}
								<span className='team-activity__date'>{formatTeamActivityDate(element.date)}</span>
							</li>

							{/* Разделительная линия */}
							{(index !== paginatedItems.length - 1 || totalPages > 1) && (
								<div className='dividing-line'></div>
							)}
						</Fragment>
					))}
				</ul>
			) : (
				<EmptyState message='В данный момент нет данных об активности.' />
			)}

			{/* Пагинация */}
			{mockTeamActivity.length > 0 && totalPages > 1 && (
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					onPageChange={setCurrentPage}
				/>
			)}
		</div>
	);
};

export default TeamActivity;
