import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/client';
import ProductCard from '../components/ProductCard';

interface Product {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const location = useLocation();
  const navigate = useNavigate();
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const type = params.get('type') || '';
  const size = params.get('size') || '';
  const color = params.get('color') || '';

  function setParam(key: string, value: string) {
    const p = new URLSearchParams(location.search);
    if (value) p.set(key, value); else p.delete(key);
    navigate({ pathname: '/products', search: p.toString() });
  }

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await api.get('/products' + location.search);
      setProducts(res.data);
      setLoading(false);
    }
    load();
  }, [location.search]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <aside className="md:col-span-1 card p-4 h-fit space-y-4">
        <h3 className="font-semibold mb-3">Filters</h3>
        <div className="space-y-2 text-sm">
          <label className="block text-xs uppercase text-zinc-500">Type</label>
          <div className="flex gap-2 flex-wrap">
            <button className={`chip ${type==='tops'?'chip-active':''}`} onClick={() => setParam('type', type==='tops'?'': 'tops')}>Tops</button>
            <button className={`chip ${type==='bottoms'?'chip-active':''}`} onClick={() => setParam('type', type==='bottoms'?'': 'bottoms')}>Bottoms</button>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <label className="block text-xs uppercase text-zinc-500">Size</label>
          <div className="flex gap-2 flex-wrap">
            {['S','M','L','XL','30','32','34','36'].map(s => (
              <button key={s} className={`chip ${size===s?'chip-active':''}`} onClick={() => setParam('size', size===s?'': s)}>{s}</button>
            ))}
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <label className="block text-xs uppercase text-zinc-500">Color</label>
          <div className="flex gap-2 flex-wrap">
            {['white','black','blue','gray','khaki','navy','darkblue'].map(c => (
              <button key={c} className={`chip capitalize ${color===c?'chip-active':''}`} onClick={() => setParam('color', color===c?'': c)}>{c}</button>
            ))}
          </div>
        </div>
        {(type||size||color) && (
          <button className="text-sm underline" onClick={() => navigate('/products')}>Clear filters</button>
        )}
      </aside>
      <section className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading && Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card overflow-hidden animate-pulse">
            <div className="w-full h-48 bg-zinc-200" />
            <div className="p-3 space-y-2">
              <div className="h-4 bg-zinc-200 rounded w-3/4" />
              <div className="h-4 bg-zinc-200 rounded w-1/3" />
            </div>
          </div>
        ))}
        {!loading && products.length === 0 && (
          <div className="col-span-full text-zinc-600">No products found. Try different filters.</div>
        )}
        {!loading && products.map((p) => (
          <ProductCard key={p._id} {...p} />
        ))}
      </section>
    </div>
  );
}


