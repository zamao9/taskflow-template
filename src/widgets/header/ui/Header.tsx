import { useState } from 'react';
import './header.sass';
import { InputSearch } from '../../../shared/ui/input-search';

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
			<div className='profile'></div>
		</header>
	);
};

export default Header;
