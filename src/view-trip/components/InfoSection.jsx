import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { IoIosSend } from "react-icons/io";
import { GetPlacePhoto } from '@/service/GlobalApi'; // Chỉ import hàm GetPlacePhoto của Unsplash

function InfoSection({ trip }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    trip && fetchPhoto();
  }, [trip]);

  const fetchPhoto = async () => {
    try {
      // Lấy tên địa điểm để làm từ khóa tìm ảnh
      const query = trip?.userSelection?.location?.label || trip?.userSelection?.location?.properties?.formatted;
      const resp = await GetPlacePhoto(query);
      
      if (resp.data.results && resp.data.results.length > 0) {
        setPhotoUrl(resp.data.results[0].urls.regular);
      }
    } catch (error) {
      console.error("Lỗi lấy ảnh Unsplash cho Banner:", error);
    }
  }

  return (
    <div className='w-full'>
      <img 
        src={photoUrl ? photoUrl : '/placeholder.jpg'} 
        className='h-[340px] w-full object-cover rounded-xl' 
        alt="Trip Banner"
      />

      <div className='flex justify-between items-center mt-5'>
        <div className='flex flex-col gap-3'>
          <h2 className='font-bold text-2xl text-black'>
            {trip?.userSelection?.location?.label || trip?.userSelection?.location?.properties?.formatted}
          </h2>
          <div className='flex flex-wrap gap-3 items-center'>
            <h2 className='p-1 px-4 bg-gray-200 rounded-md text-gray-600 text-xs md:text-sm flex items-center gap-1.5 font-medium'>
              📅 {trip?.userSelection?.noOfDays} Day
            </h2>
            <h2 className='p-1 px-4 bg-gray-200 rounded-md text-gray-600 text-xs md:text-sm flex items-center gap-1.5 font-medium'>
              💰 {trip?.userSelection?.budget} Budget
            </h2>
            <h2 className='p-1 px-4 bg-gray-200 rounded-md text-gray-600 text-xs md:text-sm flex items-center gap-1.5 font-medium'>
              🥂 No. Of Traveler: {trip?.userSelection?.traveler}
            </h2>
          </div>
        </div>

        <Button className="bg-black text-white hover:bg-gray-800 h-10 w-10 p-0 flex items-center justify-center rounded-md transition-all shadow-md">
          <IoIosSend className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}

export default InfoSection;