import React, { useState } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { Mail, Lock, User, Phone, Camera } from 'lucide-react';
import { Farmer } from '../types';
import { db } from '../data/db';

export default function RegisterScreen({ onRegister, onNavigateLogin }: {
  onRegister: (farmer: Farmer) => void;
  onNavigateLogin: () => void;
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    photoUri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    const newFarmer = db.saveFarmer(formData);
    onRegister(newFarmer);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 py-12">
      <GlassCard className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Join Gokula</h2>
          <p className="text-white/60">Start tracking your cattle health today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <img 
                src={formData.photoUri} 
                alt="Profile" 
                className="w-24 h-24 rounded-full border-4 border-white/20 object-cover"
              />
              <button 
                type="button"
                className="absolute bottom-0 right-0 p-2 bg-green-500 rounded-full text-white shadow-lg"
              >
                <Camera size={16} />
              </button>
            </div>
          </div>

          <Input 
            label="Full Name" 
            placeholder="John Doe"
            icon={User}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <Input 
            label="Phone Number" 
            placeholder="+91 98765 43210"
            icon={Phone}
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="farmer@example.com"
            icon={Mail}
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="Min 6 characters"
            icon={Lock}
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          
          <Button type="submit" className="w-full mt-4">Register</Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-white/60">
            Already have an account?{' '}
            <button 
              onClick={onNavigateLogin}
              className="text-green-400 font-bold hover:underline"
            >
              Log In
            </button>
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
