// Danh sách tùy chọn số lượng người đi
// Câu lệnh mẫu (Prompt) gửi cho Gemini AI
export const AI_PROMPT = `
Generate a strict JSON travel plan for Location: {location}, for {totalDays} Days for {traveler} with a {budget} budget. 

You MUST respond with a valid JSON object only. No markdown, no conversational text.
The JSON must follow this exact structure:

{
  "hotels": [
    {
      "hotelName": "Name of the hotel",
      "hotelAddress": "Full address of the hotel",
      "price": "Short price or range only (e.g., '$150-$250 per night'). DO NOT add descriptions like 'for a double room' or 'free breakfast'.",
      "hotelImageUrl": "URL or empty string",
      "geoCoordinates": "latitude, longitude",
      "rating": "Number of stars (e.g., 4.5)",
      "description": "Short description"
    }
  ],
  "itinerary": [
    {
      "day": "Day 1",
      "plan": [
        {
          "placeName": "Name of the place",
          "placeDetails": "Description of the place",
          "placeImageUrl": "URL or empty string",
          "geoCoordinates": "latitude, longitude",
          "ticketPricing": "Price or Free",
          "timeToTravel": "Time needed to visit"
        }
      ]
    }
  ]
}

CRITICAL RULES:
1. You MUST provide EXACTLY 4 different hotel recommendations in the "hotels" array.
2. Ensure the itinerary covers exactly {totalDays} days.
3. Use the exact keys provided in the template above (hotelName, hotelAddress, price, rating).
`;
export const SelectTravelesList = [
  {
    id: 1,
    title: 'Just Me',
    desc: 'A sole traveles in exploration',
    icon: '✈️',
    people: '1'
  },
  {
    id: 2,
    title: 'A Couple',
    desc: 'Two traveles in tandem',
    icon: '🥂',
    people: '2 People'
  },
  {
    id: 3,
    title: 'Family',
    desc: 'A group of fun loving adv',
    icon: '🏡',
    people: '3 to 5 People'
  },
  {
    id: 4,
    title: 'Friends',
    desc: 'A bunch of thrill-seekes',
    icon: '⛵',
    people: '5 to 10 People'
  }
];
export const SelectBudgetOptions = [
  {
    id: 1,
    title: 'Cheap',
    desc: 'Stay conscious of costs',
    icon: '💵',
  },
  {
    id: 2,
    title: 'Moderate',
    desc: 'Keep cost on the average side',
    icon: '💰',
  },
  {
    id: 3,
    title: 'Luxury',
    desc: 'Don’t worry about cost',
    icon: '💸',
  }
];