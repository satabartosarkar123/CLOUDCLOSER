#!/usr/bin/env python3
"""
CloudCloset Outfit Generator
Uses LLM to generate outfit recommendations based on user preferences and weather
"""

import json
import os
import requests
from typing import List, Dict, Any
from dataclasses import dataclass
import openai
from PIL import Image
import io
import base64

@dataclass
class OutfitRequest:
    event_type: str
    weather: str
    gender: str
    location: str
    style_preference: str
    body_type: str
    color_preferences: List[str]
    avoid_colors: List[str]
    season: str
    cultural_context: str
    wardrobe_items: List[str]

class OutfitGenerator:
    def __init__(self):
        self.openai_api_key = os.getenv('OPENAI_API_KEY')
        self.nebius_api_key = os.getenv('NEBIUS_API_KEY')
        self.nebius_endpoint = os.getenv('NEBIUS_ENDPOINT', 'https://api.nebius.ai/v1/generate')
        
        if self.openai_api_key:
            openai.api_key = self.openai_api_key

    def generate_outfit_recommendations(self, request: OutfitRequest) -> List[Dict[str, Any]]:
        """Generate 3 outfit recommendations using LLM and image generation"""
        try:
            # Generate outfit descriptions using LLM
            outfit_descriptions = self._generate_outfit_descriptions(request)
            
            # Generate images for each outfit
            recommendations = []
            for i, description in enumerate(outfit_descriptions):
                image_url = self._generate_outfit_image(description, request)
                
                recommendation = {
                    'id': f'outfit_{i+1}',
                    'description': description['description'],
                    'items': description['items'],
                    'image_url': image_url,
                    'confidence_score': description.get('confidence', 0.85)
                }
                recommendations.append(recommendation)
            
            return recommendations
            
        except Exception as e:
            print(f"Error generating outfit recommendations: {e}")
            return self._get_fallback_recommendations()

    def _generate_outfit_descriptions(self, request: OutfitRequest) -> List[Dict[str, Any]]:
        """Use LLM to generate outfit descriptions"""
        prompt = self._create_outfit_prompt(request)
        
        try:
            if self.openai_api_key:
                response = openai.ChatCompletion.create(
                    model="gpt-4",
                    messages=[
                        {"role": "system", "content": "You are a professional fashion stylist and outfit curator. Generate detailed, practical outfit recommendations."},
                        {"role": "user", "content": prompt}
                    ],
                    max_tokens=1500,
                    temperature=0.7
                )
                
                content = response.choices[0].message.content
                return self._parse_llm_response(content)
            else:
                # Fallback to mock recommendations
                return self._get_mock_outfit_descriptions(request)
                
        except Exception as e:
            print(f"Error calling LLM: {e}")
            return self._get_mock_outfit_descriptions(request)

    def _create_outfit_prompt(self, request: OutfitRequest) -> str:
        """Create a detailed prompt for the LLM"""
        return f"""
        Create 3 distinct outfit recommendations for the following scenario:

        Event Details:
        - Type: {request.event_type}
        - Weather: {request.weather}
        - Location: {request.location}
        - Season: {request.season}
        - Cultural Context: {request.cultural_context}

        Personal Profile:
        - Gender: {request.gender}
        - Body Type: {request.body_type}
        - Style Preference: {request.style_preference}
        - Preferred Colors: {', '.join(request.color_preferences)}
        - Colors to Avoid: {', '.join(request.avoid_colors)}

        Available Wardrobe Items:
        {', '.join(request.wardrobe_items) if request.wardrobe_items else 'No specific items provided'}

        Please provide 3 different outfit options in JSON format:
        {{
            "outfits": [
                {{
                    "description": "Detailed description of the complete outfit",
                    "items": ["item1", "item2", "item3"],
                    "reasoning": "Why this outfit works for the occasion",
                    "confidence": 0.9
                }}
            ]
        }}

        Consider weather appropriateness, cultural sensitivity, dress code, and personal style preferences.
        """

    def _parse_llm_response(self, content: str) -> List[Dict[str, Any]]:
        """Parse LLM response into structured outfit data"""
        try:
            # Try to extract JSON from the response
            start_idx = content.find('{')
            end_idx = content.rfind('}') + 1
            
            if start_idx != -1 and end_idx != -1:
                json_str = content[start_idx:end_idx]
                data = json.loads(json_str)
                return data.get('outfits', [])
            else:
                # Fallback parsing
                return self._parse_text_response(content)
                
        except json.JSONDecodeError:
            return self._parse_text_response(content)

    def _parse_text_response(self, content: str) -> List[Dict[str, Any]]:
        """Fallback text parsing if JSON parsing fails"""
        outfits = []
        lines = content.split('\n')
        current_outfit = {}
        
        for line in lines:
            line = line.strip()
            if 'Outfit' in line and ':' in line:
                if current_outfit:
                    outfits.append(current_outfit)
                current_outfit = {
                    'description': line,
                    'items': [],
                    'confidence': 0.8
                }
            elif line and current_outfit:
                current_outfit['items'].append(line)
        
        if current_outfit:
            outfits.append(current_outfit)
            
        return outfits[:3]  # Return max 3 outfits

    def _generate_outfit_image(self, outfit_description: Dict[str, Any], request: OutfitRequest) -> str:
        """Generate outfit image using Nebius API"""
        try:
            if self.nebius_api_key:
                return self._call_nebius_api(outfit_description, request)
            else:
                # Return placeholder image URL
                return f"https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400"
                
        except Exception as e:
            print(f"Error generating image: {e}")
            return "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400"

    def _call_nebius_api(self, outfit_description: Dict[str, Any], request: OutfitRequest) -> str:
        """Call Nebius API for image generation"""
        prompt = self._create_image_prompt(outfit_description, request)
        
        headers = {
            'Authorization': f'Bearer {self.nebius_api_key}',
            'Content-Type': 'application/json'
        }
        
        payload = {
            'prompt': prompt,
            'width': 512,
            'height': 768,
            'steps': 30,
            'guidance_scale': 7.5
        }
        
        response = requests.post(self.nebius_endpoint, headers=headers, json=payload)
        
        if response.status_code == 200:
            result = response.json()
            return result.get('image_url', '')
        else:
            raise Exception(f"Nebius API error: {response.status_code}")

    def _create_image_prompt(self, outfit_description: Dict[str, Any], request: OutfitRequest) -> str:
        """Create image generation prompt"""
        return f"""
        Fashion photography of a {request.gender} model wearing {outfit_description['description']}.
        Style: {request.style_preference}, clean background, professional lighting, 
        full body shot, fashion magazine quality, realistic, detailed clothing textures.
        Colors: {', '.join(request.color_preferences[:3])}.
        Avoid: {', '.join(request.avoid_colors[:2])}.
        """

    def _get_mock_outfit_descriptions(self, request: OutfitRequest) -> List[Dict[str, Any]]:
        """Fallback mock outfit descriptions"""
        base_outfits = [
            {
                'description': f'Classic {request.style_preference} outfit perfect for {request.event_type}',
                'items': ['dress shirt', 'tailored pants', 'leather shoes'],
                'confidence': 0.85
            },
            {
                'description': f'Modern {request.style_preference} ensemble suitable for {request.weather} weather',
                'items': ['blazer', 'chinos', 'loafers'],
                'confidence': 0.80
            },
            {
                'description': f'Elegant {request.style_preference} look ideal for the occasion',
                'items': ['button-down shirt', 'dress pants', 'oxford shoes'],
                'confidence': 0.82
            }
        ]
        return base_outfits

    def _get_fallback_recommendations(self) -> List[Dict[str, Any]]:
        """Fallback recommendations if everything fails"""
        return [
            {
                'id': 'outfit_1',
                'description': 'Classic business casual outfit',
                'items': ['dress shirt', 'chinos', 'leather shoes'],
                'image_url': 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
                'confidence_score': 0.75
            },
            {
                'id': 'outfit_2',
                'description': 'Smart casual ensemble',
                'items': ['polo shirt', 'dark jeans', 'sneakers'],
                'image_url': 'https://images.pexels.com/photos/1040849/pexels-photo-1040849.jpeg?auto=compress&cs=tinysrgb&w=400',
                'confidence_score': 0.70
            },
            {
                'id': 'outfit_3',
                'description': 'Formal evening wear',
                'items': ['dress shirt', 'suit jacket', 'dress shoes'],
                'image_url': 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
                'confidence_score': 0.80
            }
        ]

def main():
    """Main function for testing"""
    generator = OutfitGenerator()
    
    # Test request
    test_request = OutfitRequest(
        event_type="business meeting",
        weather="sunny, 25°C",
        gender="male",
        location="New York",
        style_preference="classic",
        body_type="average",
        color_preferences=["navy", "white", "gray"],
        avoid_colors=["bright red", "neon"],
        season="spring",
        cultural_context="professional",
        wardrobe_items=["blue shirt", "black pants", "leather shoes"]
    )
    
    recommendations = generator.generate_outfit_recommendations(test_request)
    print(json.dumps(recommendations, indent=2))

if __name__ == "__main__":
    main()