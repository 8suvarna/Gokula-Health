import React, { useState, useEffect } from 'react';
import { GlassCard, Button, Input } from '../components/UI';
import { db } from '../data/db';
import { Cattle, Screen } from '../types';
import { Camera, ArrowLeft, Save } from 'lucide-react';

export default function AddCattleScreen({ navigateTo, editCattle }: { 
  navigateTo: (screen: Screen, data?: any) => void;
  editCattle: Cattle | null;
}) {
  const [formData, setFormData] = useState<Omit<Cattle, 'id'>>({
    name: '',
    breed: '',
    age: 0,
    gender: 'Cow',
    weight: 0,
    healthStatus: 'Healthy',
    photoUri: 'https://cdn-icons-png.flaticon.com/512/2395/2395796.png'
  });

  useEffect(() => {
    if (editCattle) {
      setFormData({
        name: editCattle.name,
        breed: editCattle.breed,
        age: editCattle.age,
        gender: editCattle.gender,
        weight: editCattle.weight,
        healthStatus: editCattle.healthStatus,
        photoUri: editCattle.photoUri
      });
    }
  }, [editCattle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editCattle) {
      db.updateCattle({ ...formData, id: editCattle.id });
    } else {
      db.addCattle(formData);
    }
    navigateTo('CATTLE_LIST');
  };

  return (
    <div className="flex-1 pb-10">
      {/* Header */}
      <div className="p-6 pt-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigateTo('CATTLE_LIST')} className="p-2 bg-white/10 rounded-xl">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-black">{editCattle ? 'Edit' : 'Add'} Cattle</h1>
        </div>
      </div>

      <div className="px-6">
        <GlassCard className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
                  <img 
                    src={formData.photoUri} 
                    alt="Cattle Preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <button 
                  type="button" 
                  className="absolute -bottom-2 -right-2 p-3 bg-green-500 rounded-2xl shadow-xl border-4 border-black"
                >
                  <Camera size={20} />
                </button>
              </div>
            </div>

            <Input 
              label="Cattle Name" 
              placeholder="e.g. Lakshmi" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Breed" 
                placeholder="e.g. Gir" 
                value={formData.breed}
                onChange={(e) => setFormData({...formData, breed: e.target.value})}
                required
              />
              <Input 
                label="Age (Years)" 
                type="number" 
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium ml-1 text-white/80">Gender</label>
              <div className="flex gap-2">
                {['Cow', 'Bull'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setFormData({...formData, gender: g as any})}
                    className={`flex-1 py-3 rounded-2xl font-bold border transition-all ${
                      formData.gender === g 
                        ? "bg-sky-500 border-sky-400 text-white" 
                        : "bg-white/5 border-white/10 text-white/60"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Weight (kg)" 
                type="number" 
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: Number(e.target.value)})}
                required
              />
              <div className="space-y-1">
                <label className="text-sm font-medium ml-1 text-white/80">Health Status</label>
                <select 
                  className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white focus:outline-none"
                  value={formData.healthStatus}
                  onChange={(e) => setFormData({...formData, healthStatus: e.target.value as any})}
                >
                  <option className="bg-slate-900" value="Healthy">Healthy</option>
                  <option className="bg-slate-900" value="Sick">Sick</option>
                  <option className="bg-slate-900" value="Under Treatment">Under Treatment</option>
                  <option className="bg-slate-900" value="Pregnant">Pregnant</option>
                </select>
              </div>
            </div>

            <Button type="submit" className="w-full h-14 mt-4">
              <Save size={20} />
              {editCattle ? 'Update' : 'Save'} Cattle Record
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
