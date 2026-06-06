import axios from "axios";

// URL gốc của Unsplash API để tìm kiếm ảnh
const BASE_URL = 'https://api.unsplash.com/search/photos';

// Hàm gọi API Unsplash
export const GetPlacePhoto = (searchQuery) => {
  return axios.get(BASE_URL, {
    params: {
      query: searchQuery,
      client_id: import.meta.env.VITE_UNSPLASH_API_KEY, // Lấy Key từ file .env.local
      per_page: 1, // Chỉ cần lấy 1 ảnh
      orientation: 'landscape' // Ưu tiên ảnh ngang cho giao diện card
    }
  });
};