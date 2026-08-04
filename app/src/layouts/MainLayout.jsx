import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main className="container my-5">
        <Outlet />
      </main>
    </>
  );
}