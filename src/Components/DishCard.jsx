import React from 'react';
import { useNavigate } from 'react-router-dom';

function DishCard({ meal }) {
  const navigate = useNavigate();

  return (
    <div className="meal text-center hover:shadow-xl group hover:scale-105 duration-300 transition-all bg-white p-12 pb-4 rounded-[35px]">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full group-hover:rotate-360deg duration-700 transition-all rounded-full drop-shadow-xl -translate-y-20 shadow-2xl"
      />
      <h3 className="font-semibold -mt-12 font-Pacifico tracking-wider text-xl">{meal.strMeal.split(" ").slice(0,4).join(" ")}</h3>
      <h5 className="flex justify-center items-center gap-2 text-emerald-600">{meal.strArea}</h5>
      <button
        onClick={() => navigate(`/meal/${meal.idMeal}`)}
        className="text-white bg-linear-to-r mt-4 bg-secondary hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 px-8 py-2 rounded-full"
      >
        View Recipe
      </button>
    </div>
  );
}

export default DishCard;
