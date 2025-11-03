import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import RatingStars from '../components/RatingStars.jsx';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error('Товар не найден');
        return r.json();
      })
      .then((data) => !cancelled && setProduct(data))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;
  if (!product) return null;

  return (
    <div className="product">
      <div className="product-card">
        <h2>{product.title}</h2>
        <img src={product.image} alt={product.title} className="product-image" />
        <p>
          <strong>Price:</strong> {product.price} $
        </p>
        <p>
          <strong>Description:</strong> {product.description}
        </p>
        <RatingStars value={product?.rating?.rate} size={20} />
      </div>
      <button className="back" onClick={() => navigate(-1)}>НАЗАД</button>
    </div>
  );
}


