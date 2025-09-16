# CloudCloset - AI-Powered Style Assistant

CloudCloset is an intelligent outfit recommendation system that uses AI to curate perfect outfits based on weather, occasion, and your personal wardrobe.

## Features

- **AI-Powered Recommendations**: Uses LLM to generate personalized outfit suggestions
- **Weather Integration**: Real-time weather data for location-appropriate outfits
- **Image Generation**: Creates visual outfit previews using Nebius AI
- **Personal Wardrobe**: Upload and manage your clothing collection
- **Event Planning**: Get outfit recommendations for specific occasions
- **User Profiles**: Customize style preferences and body type settings

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Firebase for authentication
- Lucide React for icons

### Backend (Python)
- Flask API server
- OpenAI GPT-4 for outfit recommendations
- Nebius AI for image generation
- OpenWeatherMap for weather data

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install Node.js dependencies
npm install

# Install Python dependencies
pip install -r requirements.txt
```

### 2. Environment Configuration

Copy `.env.example` to `.env` and fill in your API keys:

```bash
cp .env.example .env
```

Required API keys:
- **OpenAI API Key**: For LLM outfit generation
- **Nebius API Key**: For outfit image generation
- **OpenWeatherMap API Key**: For weather data
- **Firebase Config**: For user authentication

### 3. Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication with Email/Password
3. Create a Firestore database
4. Add your Firebase config to `.env`

### 4. Run the Application

#### Development Mode (Both Frontend and Backend)
```bash
npm run dev:full
```

#### Or run separately:
```bash
# Frontend only
npm run dev

# Backend API only
npm run dev:api
```

The frontend will be available at `http://localhost:5173`
The Python API will be available at `http://localhost:5000`

## API Endpoints

### POST /api/generate-outfits
Generate outfit recommendations based on user preferences and event details.

**Request Body:**
```json
{
  "event_type": "business meeting",
  "weather": "sunny, 25°C",
  "gender": "male",
  "location": "New York",
  "style_preference": "classic",
  "body_type": "average",
  "color_preferences": ["navy", "white", "gray"],
  "avoid_colors": ["bright red", "neon"],
  "season": "spring",
  "cultural_context": "professional",
  "wardrobe_items": ["blue shirt", "black pants"]
}
```

### GET /api/weather?location=<location>
Get current weather data for outfit recommendations.

### GET /api/health
Health check endpoint for the API server.

## Project Structure

```
cloudcloset/
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── contexts/          # React contexts
│   ├── pages/             # Page components
│   ├── services/          # API service layer
│   └── firebase.ts        # Firebase configuration
├── api/                   # Python backend
│   ├── outfit_generator.py # LLM outfit generation
│   ├── weather_service.py  # Weather API integration
│   └── server.py          # Flask API server
├── requirements.txt       # Python dependencies
└── package.json          # Node.js dependencies
```

## Usage

1. **Sign Up/Login**: Create an account or sign in
2. **Build Wardrobe**: Upload photos of your clothes in the Wardrobe section
3. **Set Preferences**: Configure your style preferences in Profile
4. **Get Ready**: Use the "Get Ready Now" feature to get outfit recommendations
5. **Save Outfits**: Save your favorite recommendations for future use

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.