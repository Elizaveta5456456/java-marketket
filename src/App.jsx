import { Routes, Route, Navigate } from 'react-router-dom';
import Products from './pages/Products.jsx';
import Product from './pages/Product.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Navigate to="products" replace />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}


