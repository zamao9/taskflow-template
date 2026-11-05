import { useState } from 'react';
import { mockCurrentUser, UserProfile } from '@/entities/user';
import { InputSearch } from '@/shared/ui/input-search';
import './header.sass';

const Header = () => {
	const [searchValue, setSearchValue] = useState('');

	return (
		<header className='header'>
			{/* Инпут поиска */}
			<InputSearch
				id='full-search'
				value={searchValue}
				onChange={setSearchValue}
				placeholder='Поиск задач, проектов, людей...'
				ariaLabel='Поиск задач, проектов, людей...'
			/>

			{/* Отображение профиля */}
			<UserProfile user={mockCurrentUser} />
		</header>
	);
};

export default Header;
