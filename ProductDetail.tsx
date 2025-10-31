import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useCart } from '../store/cart';

interface Product {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  description?: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const add = useCart((s) => s.add);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
    }
    load();
  }, [id]);

  if (!product) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="img-hero"><img src={product.imageUrl} /></div>
      <div className="bg-white rounded-xl shadow-sm ring-1 ring-zinc-200 p-5">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-zinc-600 mt-2">{product.description}</p>
        <div className="text-2xl mt-4 font-semibold">${product.price.toFixed(2)}</div>
        <button
          className="mt-6 bg-black text-white px-4 py-2 rounded-md hover:bg-zinc-800"
          onClick={() => {
            add({ productId: product._id, name: product.name, price: product.price, quantity: 1, imageUrl: product.imageUrl });
            navigate('/checkout');
          }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}


