import { db } from '@/service/firebaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserTripCardItem from './components/UserTripCardItem';

function MyTrips() {
  const [userTrips, setUserTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    GetUserTrips();
  }, []);

  // Lấy danh sách chuyến đi từ Firebase dựa trên email
  const GetUserTrips = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    
    // Nếu chưa đăng nhập thì đẩy về trang chủ
    if (!user) {
      navigate('/');
      return;
    }

    const q = query(collection(db, 'AITrips'), where('userEmail', '==', user?.email));
    const querySnapshot = await getDocs(q);
    
    const trips = [];
    querySnapshot.forEach((doc) => {
      trips.push(doc.data());
    });
    
    setUserTrips(trips);
  };

  return (
    // Dùng container căn giữa để giao diện không bị ép quá hẹp như lỗi cũ
    <div className='max-w-7xl mx-auto sm:px-10 md:px-20 lg:px-32 px-5 mt-10 mb-20'>
      <h2 className='font-bold text-3xl'>My Trips</h2>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10'>
        {userTrips?.length > 0 ? userTrips.map((trip, index) => (
          <UserTripCardItem trip={trip} key={index} />
        )) 
        // Hiệu ứng Skeleton nhấp nháy khi đang tải dữ liệu
        : [1, 2, 3, 4, 5, 6].map((item, index) => (
          <div key={index} className='h-[250px] w-full bg-slate-200 animate-pulse rounded-xl'>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyTrips;