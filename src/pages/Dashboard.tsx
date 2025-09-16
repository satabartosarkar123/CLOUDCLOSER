import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, Shirt, Plus, CloudRain, Clock } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Ready to find the perfect outfit for today?</p>
        </div>

        {/* Quick Action Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Link
            to="/get-ready"
            className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-xl text-white hover:shadow-lg transform hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <Sparkles className="h-8 w-8" />
              <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded-full">Popular</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Get Ready Now</h3>
            <p className="text-blue-100">Get AI-powered outfit recommendations for any occasion</p>
          </Link>

          <Link
            to="/wardrobe"
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transform hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <Shirt className="h-8 w-8 text-gray-600" />
              <Plus className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">My Wardrobe</h3>
            <p className="text-gray-600">Manage your clothes, shoes, and accessories</p>
          </Link>

          <Link
            to="/calendar"
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transform hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-gray-600" />
              <Clock className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Events</h3>
            <p className="text-gray-600">View and manage your upcoming events</p>
          </Link>
        </div>

        {/* Today's Weather */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Today's Weather</h2>
            <CloudRain className="h-6 w-6 text-blue-500" />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 mb-1">24°C</div>
              <div className="text-sm text-gray-600">Current Temperature</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600 mb-1">68%</div>
              <div className="text-sm text-gray-600">Humidity</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 mb-1">Partly Cloudy</div>
              <div className="text-sm text-gray-600">Conditions</div>
            </div>
          </div>
        </div>

        {/* Recent Outfits */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Recommendations</h2>
          <div className="text-center py-12 text-gray-500">
            <Shirt className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>No recent outfit recommendations yet.</p>
            <p className="text-sm mt-2">Click "Get Ready Now" to generate your first outfit!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;