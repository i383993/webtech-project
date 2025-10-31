import { Link } from 'react-router-dom';

export default function SelectType() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <Link to="/products?type=tops" className="card p-4 hover:shadow-md transition">
        <div className="img-thumb mb-3"><img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f" /></div>
        <div className="text-lg font-semibold">Tops</div>
        <p className="text-sm text-zinc-600 mt-1">Tees, shirts, hoodies and more.</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex rounded-md bg-blue-500 text-white text-sm px-3 py-2">Browse</span>
          <span className="chip">Save</span>
        </div>
      </Link>
      <Link to="/products?type=bottoms" className="card p-4 hover:shadow-md transition">
        <div className="img-thumb mb-3"><img src="https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6" /></div>
        <div className="text-lg font-semibold">Bottoms</div>
        <p className="text-sm text-zinc-600 mt-1">Jeans, chinos, joggers and more.</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex rounded-md bg-blue-500 text-white text-sm px-3 py-2">Browse</span>
          <span className="chip">Save</span>
        </div>
      </Link>
    </div>
  );
}


