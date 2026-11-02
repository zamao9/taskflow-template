import { useRef, type ChangeEvent } from 'react';
import CloseIcon from '../../icons/CloseIcon';
import SearchIcon from '../../icons/SearchIcon';
import './input-search.sass';
import type { InputSearchProps } from '../types';

const InputSearch = ({
	value,
	onChange,
	placeholder = 'Поиск...',
	ariaLabel,
	id,
}: InputSearchProps) => {
	const inputRef = useRef<HTMLInputElement>(null);

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		onChange(event.target.value);
	};

	const handleClear = () => {
		onChange('');
		inputRef.current?.focus();
	};

	return (
		<div className='input-search'>
			{/* Иконка поиска */}
			<SearchIcon className={`input-search__search-icon ${value ? 'is-active' : ''}`} />

			{/* Поле поиска */}
			<input
				type='search'
				className='input-search__field'
				placeholder={placeholder}
				aria-label={ariaLabel}
				id={id}
				ref={inputRef}
				value={value}
				onChange={handleChange}
			/>

			{/* Иконка удаления текста */}
			{value.length > 0 && (
				<button
					type='button'
					className='input-search__close-icon'
					aria-label='Очистить поле поиска'
					onClick={handleClear}
				>
					<CloseIcon width={20} height={20} />
				</button>
			)}
		</div>
	);
};

export default InputSearch;
