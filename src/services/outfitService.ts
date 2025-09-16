interface OutfitRequest {
  event_type: string;
  weather: string;
  gender: string;
  location: string;
  style_preference: string;
  body_type: string;
  color_preferences: string[];
  avoid_colors: string[];
  season: string;
  cultural_context: string;
  wardrobe_items: string[];
}

interface OutfitRecommendation {
  id: string;
  description: string;
  items: string[];
  image_url: string;
  confidence_score: number;
}

export class OutfitService {
  private static readonly API_BASE = '/api';

  static async generateOutfitRecommendations(
    formData: any,
    profileData: any,
    wardrobeItems: any[]
  ): Promise<OutfitRecommendation[]> {
    try {
      // Get weather data
      const weatherData = await this.getWeatherData(formData.location);
      
      // Prepare request for LLM
      const outfitRequest: OutfitRequest = {
        event_type: formData.occasion,
        weather: `${weatherData.condition}, ${weatherData.temperature}°C`,
        gender: profileData.gender,
        location: formData.location,
        style_preference: profileData.stylePreference,
        body_type: profileData.bodyType,
        color_preferences: profileData.colorPreferences,
        avoid_colors: profileData.avoidColors,
        season: this.getCurrentSeason(),
        cultural_context: formData.vibe || '',
        wardrobe_items: wardrobeItems.map(item => item.name)
      };

      // Call Python LLM service
      const response = await fetch(`${this.API_BASE}/generate-outfits`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(outfitRequest)
      });

      if (!response.ok) {
        throw new Error('Failed to generate outfit recommendations');
      }

      const recommendations = await response.json();
      return recommendations;
    } catch (error) {
      console.error('Error generating outfit recommendations:', error);
      throw error;
    }
  }

  private static async getWeatherData(location: string) {
    try {
      const response = await fetch(`${this.API_BASE}/weather?location=${encodeURIComponent(location)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching weather:', error);
      // Return mock data as fallback
      return {
        condition: 'partly cloudy',
        temperature: 24,
        humidity: 68
      };
    }
  }

  private static getCurrentSeason(): string {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
  }
}