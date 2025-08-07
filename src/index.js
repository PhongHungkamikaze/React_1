import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import UserPage from './pages/user';
import BookPage from './pages/book.jsx';
import './styles/global.css';
import ErrorPage from './pages/error.jsx';
import HomePage from './components/web/homepage.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/users",
        element: <UserPage />,
      },
      {
        path: "/books",
        element: <BookPage />,
      }
    ]
  },
  {
    path: "/login",
    element: <LoginPage />,

  },
  {
    path: "/register",
    element: <RegisterPage />,
  }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  //<React.StrictMode>
  <RouterProvider router={router} />
  //</React.StrictMode>

);


