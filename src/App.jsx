import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Layout from './Layouts/Layout';
import Home from './Pages/Home';
import MealDetail from './Pages/MealDetail';
import NotFound from './Pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'category/:name', element: <Home /> },
      { path: 'meal/:id', element: <MealDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
