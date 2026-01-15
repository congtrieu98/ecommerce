import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Cart() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    api.get('cart').then((res) => {
      setItems(res.data);
    });
  }, []);

  const total = items.reduce(
    (sum, i) => sum + Number(i.product.price) * i.quantity,
    0
  );

  return (
    <div>
      <h2>Checkout</h2>

      {items.map((i) => (
        <div key={i.id}>
          <p>{i.product.name}</p>
          <p>Price: {i.product.price}</p>
          <p>Qty: {i.quantity}</p>
        </div>
      ))}

      <hr />
      <h3>Total: {total}</h3>
    </div>
  );
}
