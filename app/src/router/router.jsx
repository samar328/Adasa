import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import NotFound from '../pages/NotFound/NotFound';
import Home from '../pages/Home/Home';
import Blog from '../pages/Blog/Blog';
import PostDetails from '../pages/PostDetails/PostDetails';
import About from '../pages/About/About';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'Blog', element: <Blog /> },
      { path: 'about', element: <About /> },
      { path: 'blog/:id', element: <PostDetails /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);