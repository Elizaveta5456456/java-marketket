import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RatingStars from '../components/RatingStars.jsx';

const API_URL = 'https://fakestoreapi.com/products';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error('Не удалось загрузить товары');
        return r.json();
      })
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;

  return (
    <div>
      <h1>Товары 🛒</h1>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <Link className="title" to={`/product/${p.id}`}>
              {p.title}
            </Link>
            <RatingStars value={p?.rating?.rate} />
          </div>
        ))}
      </div>
    </div>
  );
}


