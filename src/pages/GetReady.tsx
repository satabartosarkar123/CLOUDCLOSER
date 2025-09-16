import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Sparkles, Palette, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { OutfitService } from '../services/outfitService';
import { useAuth } from '../contexts/AuthContext';

interface FormData {
  date: string;
  location: string;
  time: string;
  occasion: string;
  vibe: string;
  dressCode: string;
  weather?: string;
  temperature?: string;
}

const GetReady = () => {
  const { currentUser } = useAuth();
  const [formData, setFormData] = useState<FormData>({
    date: '',
    location: '',
    time: '',
    occasion: '',
    vibe: '',
    dressCode: ''
  });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.location || !formData.occasion) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    try {
      // Mock profile data - in real app, fetch from Firebase
      const profileData = {
        gender: 'male',
        stylePreference: 'classic',
        bodyType: 'average',
        colorPreferences: ['navy', 'white', 'gray'],
        avoidColors: ['bright red', 'neon']
      };
      
      // Mock wardrobe items - in real app, fetch from Firebase
      const wardrobeItems = [
        { name: 'Blue dress shirt', category: 'shirts' },
        { name: 'Black chinos', category: 'pants' },
        { name: 'Brown leather shoes', category: 'shoes' }
      ];
      
      const outfitRecommendations = await OutfitService.generateOutfitRecommendations(
        formData,
        profileData,
        wardrobeItems
      );
      
      setRecommendations(outfitRecommendations);
      
      toast.success('Outfit recommendations generated!');
    } catch (error) {
      console.error('Error generating recommendations:', error);
      toast.error('Failed to generate recommendations. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Get Ready</h1>
          <p className="text-gray-600">Tell us about your event and we'll create perfect outfit recommendations</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-blue-500 to-purple-600">
            <h2 className="text-xl font-bold text-white flex items-center">
              <Sparkles className="h-6 w-6 mr-2" />
              Event Details
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="Enter location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Occasion *
                </label>
                <select
                  name="occasion"
                  required
                  value={formData.occasion}
                  onChange={handleInputChange}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select occasion</option>
                  <option value="wedding">Wedding</option>
                  <option value="business">Business Meeting</option>
                  <option value="casual">Casual Outing</option>
                  <option value="date">Date Night</option>
                  <option value="party">Party</option>
                  <option value="formal">Formal Event</option>
                  <option value="cultural">Cultural Event</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vibe
                </label>
                <div className="relative">
                  <Palette className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="vibe"
                    placeholder="e.g., elegant, casual, trendy"
                    value={formData.vibe}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dress Code
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <select
                    name="dressCode"
                    value={formData.dressCode}
                    onChange={handleInputChange}
                    className="pl-10 w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select dress code</option>
                    <option value="casual">Casual</option>
                    <option value="business-casual">Business Casual</option>
                    <option value="semi-formal">Semi-Formal</option>
                    <option value="formal">Formal</option>
                    <option value="black-tie">Black Tie</option>
                    <option value="white-tie">White Tie</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:transform-none"
            >
              {loading ? 'Generating Recommendations...' : 'Get Outfit Recommendations'}
            </button>
          </form>
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Your Outfit Recommendations</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {recommendations.map((image, index) => (
                <div key={recommendation.id || index} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <img
                    src={recommendation.image_url}
                    alt={recommendation.description}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{recommendation.description}</h3>
                    <div className="text-sm text-gray-600 mb-2">
                      <strong>Items:</strong> {recommendation.items.join(', ')}
                    </div>
                    <div className="text-xs text-blue-600 mb-3">
                      Confidence: {Math.round(recommendation.confidence_score * 100)}%
                    </div>
                    <button className="mt-3 w-full bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors">
                      Save Outfit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GetReady;