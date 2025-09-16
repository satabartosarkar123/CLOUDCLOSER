#!/usr/bin/env python3
"""
CloudCloset API Server
Flask server to handle outfit generation and weather requests
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from outfit_generator import OutfitGenerator, OutfitRequest
from weather_service import WeatherService

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Initialize services
outfit_generator = OutfitGenerator()
weather_service = WeatherService()

@app.route('/api/generate-outfits', methods=['POST'])
def generate_outfits():
    """Generate outfit recommendations"""
    try:
        data = request.get_json()
        
        # Create OutfitRequest object
        outfit_request = OutfitRequest(
            event_type=data.get('event_type', ''),
            weather=data.get('weather', ''),
            gender=data.get('gender', ''),
            location=data.get('location', ''),
            style_preference=data.get('style_preference', ''),
            body_type=data.get('body_type', ''),
            color_preferences=data.get('color_preferences', []),
            avoid_colors=data.get('avoid_colors', []),
            season=data.get('season', ''),
            cultural_context=data.get('cultural_context', ''),
            wardrobe_items=data.get('wardrobe_items', [])
        )
        
        # Generate recommendations
        recommendations = outfit_generator.generate_outfit_recommendations(outfit_request)
        
        return jsonify(recommendations)
        
    except Exception as e:
        print(f"Error in generate_outfits: {e}")
        return jsonify({'error': 'Failed to generate outfit recommendations'}), 500

@app.route('/api/weather', methods=['GET'])
def get_weather():
    """Get weather data for a location"""
    try:
        location = request.args.get('location')
        if not location:
            return jsonify({'error': 'Location parameter is required'}), 400
        
        weather_data = weather_service.get_weather_data(location)
        return jsonify(weather_data)
        
    except Exception as e:
        print(f"Error in get_weather: {e}")
        return jsonify({'error': 'Failed to fetch weather data'}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'service': 'CloudCloset API'})

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_ENV') == 'development'
    
    print(f"Starting CloudCloset API server on port {port}")
    print("Available endpoints:")
    print("  POST /api/generate-outfits - Generate outfit recommendations")
    print("  GET /api/weather?location=<location> - Get weather data")
    print("  GET /api/health - Health check")
    
    app.run(host='0.0.0.0', port=port, debug=debug)