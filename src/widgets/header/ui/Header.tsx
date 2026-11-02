import { useState } from 'react';
import './header.sass';
import { InputSearch } from '../../../shared/ui/input-search';
import { UserProfile } from '../../../entities/user';
import type { User } from '../../../entities/user/model';
import alexeiPetrov from '../../../entities/user/assets/avatars/alexei-petrov.jpg';

// Данные профиля
const currentUser: User = {
	id: '1',
	name: 'Алексей Петров',
	role: 'Frontend Developer',
	avatar: alexeiPetrov,
};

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
			<UserProfile user={currentUser} />
		</header>
	);
};

export default Header;
