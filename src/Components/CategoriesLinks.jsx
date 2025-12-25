import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function CategoriesLinks() {

  const categories = [
    'All','Beef','Breakfast','Chicken','Dessert','Goat','Lamb','Miscellaneous',
    'Pasta','Pork','Seafood','Side','Starter','Vegan','Vegetarian'
  ];

  const navigate = useNavigate();
  const [selected, setSelected] = useState('All');

  const handleSelect = (e) => {
    const value = e.target.value;
    setSelected(value);
    if (value === 'All') navigate('/');
    else navigate(`/category/${value}`);
  };

  return (
    <>
      {/* Desktop NavLinks */}
      <ul className="sm:flex hidden mt-8 flex-wrap gap-4 font-medium text-center text-gray-500 border-b border-gray-200 dark:border-gray-700 dark:text-gray-400">
        {categories.map(cat => (
          <li key={cat}>
            <NavLink
              to={cat === 'All' ? '/' : `/category/${cat}`}
              className={({ isActive }) =>
                `inline-block px-4 py-2 border rounded-full transition-all hover:shadow-xl
                ${isActive ? 'bg-black text-white' : 'hover:bg-gray-50 hover:text-gray-600'}`
              }
            >
              {cat}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Mobile Select */}
      <div className="sm:hidden mt-4">
        <select
          value={selected}
          onChange={handleSelect}
          className="w-full p-2 rounded-lg border shadow-md text-gray-700 "
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}

export default CategoriesLinks;
