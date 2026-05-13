import React, { useState } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { Mail, Lock, User, Phone, Camera } from 'lucide-react';
import { Farmer } from '../types';
import { db } from '../data/db';

export default function LoginScreen({ onLogin, onNavigateRegister }: { 
  onLogin: (farmer: Farmer) => void;
  onNavigateRegister: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const farmers = db.getFarmers();
    const farmer = farmers.find(f => f.email === email && f.password === password);
    
    if (farmer) {
      onLogin(farmer);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6">
      <GlassCard className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
          <p className="text-white/60">Login to manage your dairy farm</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="farmer@example.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {error && <p className="text-red-400 text-sm text-center font-medium">{error}</p>}

          <Button type="submit" className="w-full mt-4">Login</Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-white/60">
            Don't have an account?{' '}
            <button 
              onClick={onNavigateRegister}
              className="text-green-400 font-bold hover:underline"
            >
              Register Now
            </button>
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
