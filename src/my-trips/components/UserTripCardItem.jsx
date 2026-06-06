import { GetPlacePhoto } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function UserTripCardItem({ trip }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    trip && fetchPhoto();
  }, [trip]);

  // Dùng Unsplash API để lấy hình ảnh thay vì Google
  const fetchPhoto = async () => {
    try {
      const query = trip?.userSelection?.location?.label || trip?.userSelection?.location?.properties?.formatted;
      const resp = await GetPlacePhoto(query);
      
      if (resp.data.results && resp.data.results.length > 0) {
        setPhotoUrl(resp.data.results[0].urls.regular);
      }
    } catch (error) {
      console.error("Lỗi lấy ảnh Unsplash cho My Trips:", error);
    }
  }

  return (
    <Link to={'/view-trip/' + trip?.id} className='text-black no-underline'>
      <div className='hover:scale-105 transition-all cursor-pointer'>
        <img 
          src={photoUrl ? photoUrl : '/placeholder.jpg'} 
          className='object-cover rounded-xl h-[250px] w-full shadow-sm' 
          alt="trip" 
        />
        
        <div className='mt-2'>
          <h2 className='font-bold text-lg line-clamp-1'>
            {trip?.userSelection?.location?.label || trip?.userSelection?.location?.properties?.formatted}
          </h2>
          <h2 className='text-sm text-gray-500'>
            {trip?.userSelection?.noOfDays} Days trip with {trip?.userSelection?.budget} Budget
          </h2>
        </div>
      </div>
    </Link>
  );
}

export default UserTripCardItem;