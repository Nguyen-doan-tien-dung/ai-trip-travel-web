import { db } from '@/service/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';

// 1. IMPORT CÁC COMPONENT CON (Hãy đảm bảo đường dẫn đúng với cấu trúc thư mục của bạn)
import InfoSection from '../components/InfoSection';
import Hotels from '../components/Hotels'; // Hoặc đường dẫn tương ứng nơi bạn đặt component Hotels
import PlacesToVisit from '../components/PlacesToVisit';
import Footer from '../components/Footer';
function Viewtrip() {

    const { tripId } = useParams();
    // 2. ĐỔI GIÁ TRỊ KHỞI TẠO THÀNH null VÌ DỮ LIỆU TRẢ VỀ LÀ MỘT OBJECT
    const [trip, setTrip] = useState(null);

    useEffect(() => {
        tripId && GetTripData();
    }, [tripId]);

    
    const GetTripData = async () => {
        const docRef = doc(db, 'AITrips', tripId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            console.log("Document:", docSnap.data());
            setTrip(docSnap.data());
        }
        else {
            console.log("No Such Document");
            toast('No trip Found!');
        }
    };

    return (
        // Thêm class padding và responsive width để giao diện thu gọn đẹp mắt ở giữa màn hình
        <div className='max-w-7xl mx-auto px-5 sm:px-10 md:px-20 mt-10 flex flex-col gap-10'>
            
            {/* Information Section */}
            <InfoSection trip={trip} />
            
            {/* Recommended Hotels */}
            <Hotels trip={trip} />
            
            {/* Daily Plan */}
            <PlacesToVisit trip={trip} />

            {/* Footer */}
            <Footer trip={trip} />
        </div>
    );
}

export default Viewtrip;