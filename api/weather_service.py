#!/usr/bin/env python3
"""
Weather Service for CloudCloset
Fetches weather data for outfit recommendations
"""

import os
import requests
from typing import Dict, Any
import json

class WeatherService:
    def __init__(self):
        self.api_key = os.getenv('OPENWEATHER_API_KEY')
        self.base_url = "http://api.openweathermap.org/data/2.5/weather"
    
    def get_weather_data(self, location: str) -> Dict[str, Any]:
        """Get current weather data for a location"""
        try:
            if self.api_key:
                return self._fetch_from_api(location)
            else:
                return self._get_mock_weather_data(location)
        except Exception as e:
            print(f"Error fetching weather data: {e}")
            return self._get_mock_weather_data(location)
    
    def _fetch_from_api(self, location: str) -> Dict[str, Any]:
        """Fetch weather data from OpenWeatherMap API"""
        params = {
            'q': location,
            'appid': self.api_key,
            'units': 'metric'
        }
        
        response = requests.get(self.base_url, params=params)
        response.raise_for_status()
        
        data = response.json()
        
        return {
            'temperature': round(data['main']['temp']),
            'condition': data['weather'][0]['description'],
            'humidity': data['main']['humidity'],
            'feels_like': round(data['main']['feels_like']),
            'wind_speed': data['wind']['speed'],
            'location': data['name']
        }
    
    def _get_mock_weather_data(self, location: str) -> Dict[str, Any]:
        """Return mock weather data when API is not available"""
        mock_data = {
            'temperature': 24,
            'condition': 'partly cloudy',
            'humidity': 68,
            'feels_like': 26,
            'wind_speed': 3.2,
            'location': location
        }
        return mock_data

def main():
    """Test the weather service"""
    weather_service = WeatherService()
    weather_data = weather_service.get_weather_data("New York")
    print(json.dumps(weather_data, indent=2))

if __name__ == "__main__":
    main()