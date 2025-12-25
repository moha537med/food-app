import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import NotFound from "./NotFound";
import Loading from "../Components/Loading";

function MealDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMeal() {
      setLoading(true);
      try {
        const { data } = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        setMeal(data.meals[0]);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }
    fetchMeal();
  }, [id]);

  if (loading) return <Loading />;
  if (!meal) return <NotFound />;

  const ingredients = [1, 2, 3, 4, 5, 6];

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-5xl font-bold mb-6 text-center">{meal.strMeal}</h1>

      {/* Image and Links / Ingredients */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Image and Links */}
        <div className="flex flex-col items-center">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-xl w-full object-cover mb-4"
          />
          <div className="flex gap-4">
            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                YouTube
              </a>
            )}
            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Source
              </a>
            )}
          </div>
        </div>

        {/* Ingredients */}
        <div className="p-6 rounded-lg shadow bg-white">
        <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
        <ul className="list-none p-4 space-y-3">
            {ingredients.map((num, index) => {
            const ingredient = meal[`strIngredient${num}`];
            const measure = meal[`strMeasure${num}`];
            const isLast = index === ingredients.length - 1;
            return ingredient ? (
                <li
                key={num}
                className={`flex justify-between items-center mb-10 ${
                    !isLast ? "border-b-2 border-gray-200 pb-2" : ""
                }`}
                >
                <span className="font-medium">{ingredient}</span>
                <span className="ml-4">{measure}</span>
                </li>
            ) : null;
            })}
        </ul>
        </div>


    </div>

      {/* Instructions */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Instructions</h2>
        <p className="whitespace-pre-line">{meal.strInstructions}</p>
      </div>
    </div>
  );
}

export default MealDetail;
