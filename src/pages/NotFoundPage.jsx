import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <h2>Ничего нет 😭</h2>
      <p>Не лазь по неизвестным ссылкам</p>
      <Link to="/products" className="back">На главную</Link>
    </div>
  );
}


