import { GoogleGenerativeAI } from "@google/generative-ai";

// 1. Cấu hình API Key
const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

// 2. Khởi tạo model
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

// 3. Cấu hình định dạng JSON
const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

// 4. Tạo phiên chat với Database (History) mẫu
export const chatSession = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {
          text: "Generate Travel Plan for Location : Las Vegas, for 3 Days for Couple with a Cheap budget ,Give me a Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, rating, Time travel each of the location for 3 days with each day plan with best time to visit in JSON format.",
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          // Dán toàn bộ JSON bạn vừa copy vào đây (nhớ bỏ các khoảng trắng thừa nếu cần)
          text: JSON.stringify({
            "travelPlan": {
              "location": "Las Vegas, Nevada",
              "duration": "3 Days",
              "targetAudience": "Couple",
              "budgetCategory": "Cheap",
              "currency": "USD",
              "hotelOptions": [
                {
                  "hotelName": "The STRAT Hotel, Casino & Tower",
                  "hotelAddress": "2000 S Las Vegas Blvd, Las Vegas, NV 89104",
                  "pricePerNight": 45,
                  "hotelImageUrl": "https://images.unsplash.com/photo-1581347000582-82859063c89c?auto=format&fit=crop&q=80&w=800",
                  "geoCoordinates": { "latitude": 36.1475, "longitude": -115.1555 },
                  "rating": 3.8,
                  "description": "An iconic part of the Vegas skyline..."
                }
              ],
              "itinerary": [
                {
                  "day": 1,
                  "theme": "The Classic South Strip & Fountains",
                  "activities": []
                }
              ]
            }
          }),
        },
      ],
    },
  ],
});