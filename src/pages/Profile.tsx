import React, { useState } from 'react';
import { User, Edit2, Save, Camera } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

interface UserProfile {
  name: string;
  email: string;
  gender: string;
  bodyType: string;
  stylePreference: string;
  colorPreferences: string[];
  avoidColors: string[];
  location: string;
}

const Profile = () => {
  const { currentUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    name: currentUser?.displayName || '',
    email: currentUser?.email || '',
    gender: 'male',
    bodyType: 'average',
    stylePreference: 'classic',
    colorPreferences: ['blue', 'navy', 'gray'],
    avoidColors: ['neon', 'bright'],
    location: 'New York'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleColorPreferenceChange = (color: string, type: 'colorPreferences' | 'avoidColors') => {
    setProfile(prev => {
      const currentColors = prev[type];
      const updatedColors = currentColors.includes(color)
        ? currentColors.filter(c => c !== color)
        : [...currentColors, color];
      
      return {
        ...prev,
        [type]: updatedColors
      };
    });
  };

  const handleSave = () => {
    // In a real app, save to Firebase
    toast.success('Profile updated successfully!');
    setEditing(false);
  };

  const colors = [
    'black', 'white', 'gray', 'brown', 'beige',
    'red', 'pink', 'purple', 'blue', 'navy',
    'green', 'yellow', 'orange', 'gold', 'silver'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-blue-500 to-purple-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                    <User className="h-10 w-10 text-gray-400" />
                  </div>
                  <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow">
                    <Camera className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
                  <p className="text-blue-100">Manage your style preferences</p>
                </div>
              </div>
              <button
                onClick={editing ? handleSave : () => setEditing(true)}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
              >
                {editing ? <Save className="h-4 w-4" /> : <Edit2 className="h-4 w-4" />}
                <span>{editing ? 'Save' : 'Edit'}</span>
              </button>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Basic Information */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    disabled
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={profile.gender}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={profile.location}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>

            {/* Style Preferences */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Style Preferences</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Body Type
                  </label>
                  <select
                    name="bodyType"
                    value={profile.bodyType}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                  >
                    <option value="tall">Tall</option>
                    <option value="average">Average</option>
                    <option value="petite">Petite</option>
                    <option value="plus-size">Plus Size</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Style Preference
                  </label>
                  <select
                    name="stylePreference"
                    value={profile.stylePreference}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                  >
                    <option value="classic">Classic</option>
                    <option value="trendy">Trendy</option>
                    <option value="casual">Casual</option>
                    <option value="formal">Formal</option>
                    <option value="bohemian">Bohemian</option>
                    <option value="minimalist">Minimalist</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Color Preferences */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Color Preferences</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Favorite Colors
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {colors.map(color => (
                      <button
                        key={color}
                        type="button"
                        disabled={!editing}
                        onClick={() => handleColorPreferenceChange(color, 'colorPreferences')}
                        className={`p-3 rounded-lg border-2 transition-all capitalize ${
                          profile.colorPreferences.includes(color)
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        } ${!editing ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <div className={`w-6 h-6 rounded-full mx-auto mb-1 bg-${color === 'white' ? 'gray-100' : color}-500 border`}></div>
                        <span className="text-xs">{color}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Colors to Avoid
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {colors.map(color => (
                      <button
                        key={color}
                        type="button"
                        disabled={!editing}
                        onClick={() => handleColorPreferenceChange(color, 'avoidColors')}
                        className={`p-3 rounded-lg border-2 transition-all capitalize ${
                          profile.avoidColors.includes(color)
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                        } ${!editing ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <div className={`w-6 h-6 rounded-full mx-auto mb-1 bg-${color === 'white' ? 'gray-100' : color}-500 border`}></div>
                        <span className="text-xs">{color}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;