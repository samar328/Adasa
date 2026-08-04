// src/pages/NotFound/NotFound.jsx
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h1>404</h1>
      <p>الصفحة غير موجودة</p>
      <Link to="/">العودة للرئيسية</Link>
    </div>
  );
}