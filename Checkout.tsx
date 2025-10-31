import { useState } from 'react';
import { useCart } from '../store/cart';
import api from '../api/client';
import Modal from '../components/Modal';
import Input from '../components/Input';

export default function Checkout() {
  const { items, total, clear, remove } = useCart();
  const [address, setAddress] = useState({ line1: '', city: '', postalCode: '', country: '' });
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function buy() {
    setMsg(null); setErr(null);
    try {
      const payload = {
        items: items.map(i => ({ productId: i.productId, quantity: i.quantity, price: i.price })),
        address: { ...address },
        total: total(),
      };
      await api.post('/orders', payload);
      clear();
      setMsg('ITEM BOUGHT');
    } catch (e: any) {
      setErr(e?.response?.data?.error || 'Purchase failed');
    }
  }

  return (
    <>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Cart</h2>
        {items.length === 0 && <p className="text-gray-600">No items.</p>}
        <ul className="space-y-2">
          {items.map(i => (
            <li key={i.productId} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="img-frame" style={{ width: 64, height: 64, border: 'none' }}><img src={i.imageUrl} /></div>
                <div>
                  <div className="font-medium">{i.name}</div>
                  <div className="text-sm text-gray-600">Qty {i.quantity} • ${i.price.toFixed(2)}</div>
                </div>
              </div>
              <button className="text-red-600" onClick={() => remove(i.productId)}>Remove</button>
            </li>
          ))}
        </ul>
        <div className="mt-4 font-semibold">Total: ${total().toFixed(2)}</div>
      </div>
      <div className="card p-4 space-y-3">
        <h2 className="font-semibold">Shipping Address</h2>
        <Input placeholder="Address line 1" value={address.line1} onChange={e=>setAddress({...address, line1: (e.target as HTMLInputElement).value})} />
        <Input placeholder="City" value={address.city} onChange={e=>setAddress({...address, city: (e.target as HTMLInputElement).value})} />
        <Input placeholder="Postal code" value={address.postalCode} onChange={e=>setAddress({...address, postalCode: (e.target as HTMLInputElement).value})} />
        <Input placeholder="Country" value={address.country} onChange={e=>setAddress({...address, country: (e.target as HTMLInputElement).value})} />
        {err && <p className="text-red-600 text-sm">{err}</p>}
        {msg && <p className="text-green-700 font-medium">{msg}</p>}
        <button className="w-full bg-black text-white py-2 rounded-md hover:bg-zinc-800" onClick={buy}>Buy</button>
      </div>
    </div>
    <Modal open={!!msg} title="Success" onClose={() => setMsg(null)}>
      <div className="space-y-2">
        <p className="text-lg font-semibold">ITEM BOUGHT</p>
        <p className="text-zinc-600">Your order has been placed successfully.</p>
      </div>
    </Modal>
    </>
  );
}


