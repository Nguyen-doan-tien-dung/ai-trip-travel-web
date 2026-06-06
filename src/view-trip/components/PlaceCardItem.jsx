import React, { useEffect, useState } from 'react';
import { FaRegClock } from "react-icons/fa6";
import { GetPlacePhoto } from '@/service/GlobalApi'; 

function PlaceCardItem({ place }) {
  const [photoUrl, setPhotoUrl] = useState();

  const placeName = place?.placeName || place?.name || place?.title || "Địa điểm";
  const placeDetails = place?.placeDetails || place?.details || place?.description || "";
  const timeToTravel = place?.timeToTravel || place?.travelTime || place?.duration || "";

  useEffect(() => {
    place && fetchPhoto();
  }, [place]);

  const fetchPhoto = async () => {
    try {
      // Lần 1: Tìm bằng tên đầy đủ
      const resp = await GetPlacePhoto(placeName);
      
      if (resp.data.results && resp.data.results.length > 0) {
        setPhotoUrl(resp.data.results[0].urls.regular);
      } else {
        // Lần 2: Nếu không tìm thấy, thử tìm bằng từ khóa rút gọn + "landmark" hoặc "city"
        const shortQuery = placeName.split(' ')[0] + " landmark"; 
        const fallbackResp = await GetPlacePhoto(shortQuery);
        
        if (fallbackResp.data.results && fallbackResp.data.results.length > 0) {
          setPhotoUrl(fallbackResp.data.results[0].urls.regular);
        }
      }
    } catch (error) {
      console.error("Lỗi lấy ảnh Unsplash (Place):", error);
    }
  }

  return (
    <a 
      href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(placeName)}
      target='_blank'
      rel='noopener noreferrer'
      className='text-black no-underline w-full'
    >
      <div className='border rounded-xl p-3 flex gap-5 hover:scale-105 transition-all cursor-pointer shadow-sm hover:shadow-md bg-white h-[160px]'>
        <img 
          src={photoUrl ? photoUrl : '/placeholder.jpg'} 
          alt={placeName} 
          className='w-[130px] h-[130px] rounded-xl object-cover flex-shrink-0'
        />
        <div className='flex flex-col justify-between flex-grow overflow-hidden'>
          <div>
            <h2 className='font-bold text-lg line-clamp-1'>{placeName}</h2>
            <p className='text-sm text-gray-500 line-clamp-3 mt-1'>{placeDetails}</p>
          </div>
          <div className='mt-2'>
            {timeToTravel && (
              <h2 className='text-sm text-gray-600 flex items-center gap-2 font-medium'>
                <FaRegClock /> {timeToTravel}
              </h2>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}

export default PlaceCardItem;