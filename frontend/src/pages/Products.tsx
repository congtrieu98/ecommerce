import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    api.get('products').then((res) => {
      setProducts(res.data);
    });
  }, []);

  const addToCart = async (productId: number) => {
    await api.post('cart', {
      productId,
      quantity: 1,
    });
  
    navigate('/cart');
  };

  return (
    <div>
      <h2>Shop</h2>

      {products.map((p: any) => (
        <div key={p.id} style={{ border: '1px solid #ccc', margin: 10 }}>
          <h3>{p.name}</h3>
          <p>Price: {p.price}</p>
          <button onClick={() => addToCart(p.id)}>Add to cart</button>
        </div>
      ))}
    </div>
  );
}
