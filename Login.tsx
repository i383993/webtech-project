import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../store/auth';
import Input from '../components/Input';
import Container from '../components/Container';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const setToken = useAuth((s) => s.setToken);
  const navigate = useNavigate();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post('/auth/login', { identifier, password });
      setToken(res.data.token);
      navigate('/select');
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-50 to-zinc-100 py-12">
      <Container size="sm">
        <form onSubmit={onSubmit} className="card mx-auto max-w-md p-6 space-y-4">
          <h1 className="text-2xl font-semibold text-center">Login</h1>

          <div className="space-y-1">
            <label className="text-sm text-zinc-700">Email</label>
            <Input placeholder="admin@gmail.com" value={identifier} onChange={(e) => setIdentifier((e.target as HTMLInputElement).value)} />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-zinc-700">Password</label>
            <Input placeholder="••••••" type="password" value={password} onChange={(e) => setPassword((e.target as HTMLInputElement).value)} />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-500">Login</button>
        </form>
      </Container>
    </div>
  );
}


