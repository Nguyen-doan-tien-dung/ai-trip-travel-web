import React, { useEffect, useState } from 'react';
import { GetPlacePhoto } from '@/service/GlobalApi'; 

function HotelCardItem({ hotel }) {
  const [photoUrl, setPhotoUrl] = useState();

  // Gom logic lấy tên chuẩn để gọi API và gắn link
  const hotelName = hotel?.hotelName || hotel?.name || hotel?.hotel_name || hotel?.title || "Khách sạn";
  const hotelAddress = hotel?.hotelAddress || hotel?.address || hotel?.hotel_address || hotel?.location || "Chưa có địa chỉ";
  const hotelPrice = hotel?.price || hotel?.hotelPrice || hotel?.cost || hotel?.price_per_night || hotel?.priceRange || "";
  const hotelRating = hotel?.rating || hotel?.hotelRating || hotel?.stars || "N/A";

  useEffect(() => {
    hotel && fetchPhoto();
  }, [hotel]);

  const fetchPhoto = async () => {
    try {
      // Lần 1: Tìm bằng tên đầy đủ
      const resp = await GetPlacePhoto(hotelName);
      
      if (resp.data.results && resp.data.results.length > 0) {
        setPhotoUrl(resp.data.results[0].urls.regular);
      } else {
        // Lần 2: Nếu không tìm thấy, thử tìm bằng từ khóa rút gọn + "hotel"
        const shortQuery = hotelName.split(' ')[0] + " hotel"; 
        const fallbackResp = await GetPlacePhoto(shortQuery);
        
        if (fallbackResp.data.results && fallbackResp.data.results.length > 0) {
          setPhotoUrl(fallbackResp.data.results[0].urls.regular);
        }
      }
    } catch (error) {
      console.error("Lỗi khi lấy ảnh từ Unsplash (Hotel):", error);
    }
  }

  return (
    <a 
      href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(hotelName + ", " + hotelAddress)}
      target='_blank'
      rel="noopener noreferrer"
      className='text-black no-underline'
    >
      <div className='hover:scale-105 transition-all cursor-pointer border rounded-xl p-3 h-full flex flex-col justify-between shadow-sm hover:shadow-md bg-white'>
        <img 
          src={photoUrl ? photoUrl : '/placeholder.jpg'} 
          className='rounded-xl w-full h-[180px] object-cover' 
          alt={hotelName} 
        />
        <div className='my-2 flex flex-col gap-2 text-left flex-grow'>
          <h2 className='font-medium text-base text-black line-clamp-1'>{hotelName}</h2>
          <h2 className='text-xs text-gray-500 flex items-center gap-1 line-clamp-2'>📍 {hotelAddress}</h2>
          <h2 className='text-sm font-semibold text-gray-700 mt-auto'>💰 {hotelPrice}</h2>
          <h2 className='text-sm text-yellow-500 font-medium flex items-center gap-1'>⭐ {hotelRating} stars</h2>
        </div>
      </div>
    </a>
  );
}

export default HotelCardItem;