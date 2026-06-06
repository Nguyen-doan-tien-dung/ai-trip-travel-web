import React from 'react';
import PlaceCardItem from './PlaceCardItem';

function PlacesToVisit({ trip }) {
  // Lấy dữ liệu lịch trình, thêm fallback key phòng hờ AI đổi tên
  const itinerary = trip?.tripData?.itinerary || trip?.tripData?.itineraries || [];

  return (
    <div>
      <h2 className='font-bold text-xl mt-10 mb-5'>Places to Visit</h2>

      <div>
        {itinerary.map((item, index) => {
          // Lấy danh sách địa điểm trong ngày
          const plan = item?.plan || item?.activities || item?.places || [];

          return (
            <div className='mt-5' key={index}>
              {/* Tên ngày (VD: Day 1, Day 2) */}
              <h2 className='font-bold text-lg mb-3'>
                {item?.day || `Day ${index + 1}`}
              </h2>

              {/* Grid 2 cột cho các địa điểm */}
              <div className='grid md:grid-cols-2 gap-5'>
                {plan.map((place, placeIndex) => {
                  // Lấy thời gian (nếu AI trả về key khác thì dự phòng)
                  const time = place?.time || place?.schedule || place?.timeToVisit || "";

                  return (
                    <div key={placeIndex}>
                      {/* Khung giờ màu cam phía trên thẻ */}
                      <h2 className='font-medium text-sm text-orange-600 mb-2'>
                        {time}
                      </h2>
                      
                      {/* Gọi Component Card và truyền dữ liệu place vào */}
                      <PlaceCardItem place={place} />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PlacesToVisit;