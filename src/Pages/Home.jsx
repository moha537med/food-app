import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import CategoriesLinks from '../Components/CategoriesLinks';
import DishCard from '../Components/DishCard';
import Loading from '../Components/Loading';

function Home() {

  const { name } = useParams(); 
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getMeals() {
    setLoading(true);
    try {
      const url =
        !name || name === 'All'
          ? 'https://www.themealdb.com/api/json/v1/1/search.php?s='
          : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`;

      const { data } = await axios.get(url);
      setMeals(data.meals || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setMeals([]);
      setLoading(false);
    }
  }

  useEffect(() => {
    getMeals();
  }, [name]);

  if (loading) return <Loading />;
  if (!meals.length) return <p>No meals found.</p>;

  return (
    <div className="container py-8 px-4">
        <h1 className="text-4xl font-bold bg-primary bg-clip-text text-transparent">
            Learn, Cook, Eat Your Food
        </h1>
        <CategoriesLinks />
        <div className="meals mt-24 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20">
            {meals.map((meal) => (
            <DishCard key={meal.idMeal} meal={meal} />
            ))}
        </div>
    </div>
  );
}


export default Home