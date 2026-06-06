import React, { useEffect, useState } from 'react';
import { GeoapifyGeocoderAutocomplete, GeoapifyContext } from '@geoapify/react-geocoder-autocomplete';
import '@geoapify/geocoder-autocomplete/styles/minimal.css';
import { toast } from 'sonner';

// Import các hằng số và danh sách lựa chọn
import { AI_PROMPT, SelectBudgetOptions, SelectTravelesList } from '../constants/options';

// Import thêm db từ cấu hình firebase của bạn (hãy đảm bảo đường dẫn đúng với dự án của bạn)
import { db } from '@/service/firebaseConfig'; 
import { doc, setDoc } from 'firebase/firestore';

import { Dialog, DialogContent, DialogDescription, DialogHeader } from "@/components/ui/dialog"; 
import { Button } from "@/components/ui/button"; 
import { FcGoogle } from "react-icons/fc"; 
import { useGoogleLogin } from '@react-oauth/google'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function CreateTrip() {
  const [formData, setFormData] = useState({});
  const [openDialog, setOpenDialog] = useState(false); // State quản lý Dialog
  const [loading, setLoading] = useState(false); // Thêm state loading theo ảnh hướng dẫn
  const navigate = useNavigate();
  const handleInputChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  // Khởi tạo hàm Login với Google
  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log(error)
  });

  // Lấy thông tin User Profile từ Google API bằng access_token
  const GetUserProfile = (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
      headers: {
        Authorization: `Bearer ${tokenInfo?.access_token}`,
        Accept: 'Application/json'
      }
    }).then((resp) => {
      console.log(resp.data);
      // Lưu thông tin user vào localStorage
      localStorage.setItem('user', JSON.stringify(resp.data));
      // Đóng dialog sau khi đăng nhập thành công
      setOpenDialog(false);
      
      // Tự động gọi lại hàm OnGenerateTrip sau khi đăng nhập xong
      OnGenerateTrip(); 
    }).catch((err) => {
      console.log("Error fetching user profile:", err);
    });
  };

  // 1. THÊM HÀM SaveAiTrip (Theo ảnh số 1)
  const SaveAiTrip = async (parsedTripData) => { // Thay tên tham số cho dễ hiểu
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const docId = Date.now().toString();

      await setDoc(doc(db, "AITrips", docId), {
        userSelection: formData,
        tripData: parsedTripData, // GẮN TRỰC TIẾP OBJECT VÀO ĐÂY, KHÔNG PARSE NỮA!
        userEmail: user?.email,
        id: docId
      });

      toast("Tạo và lưu lịch trình vào Database thành công!");
      setLoading(false);
      navigate('/view-trip/' + docId);
    } catch (error) {
      console.error("Lỗi khi lưu DB:", error);
      toast("Lỗi lưu dữ liệu!");
      setLoading(false);
    }
  };

  const OnGenerateTrip = async () => {
    // Kiểm tra xem user đã đăng nhập chưa (có trong localStorage không)
    const user = localStorage.getItem('user');
    
    if (!user) {
      setOpenDialog(true); // Mở popup đăng nhập nếu chưa có user
      return;
    }

    // Kiểm tra dữ liệu đầu vào
    if (!formData?.location || !formData?.budget || !formData?.traveler || !formData?.noOfDays) {
      toast("Please fill all details.");
      return;
    }

    if (formData?.noOfDays > 5) {
      toast("Please enter trip days less than 5.");
      return;
    }

    toast("Đang tạo kế hoạch du lịch bằng Local AI... Vui lòng đợi!"); 

    // Tạo câu lệnh hoàn chỉnh
    const FINAL_PROMPT = AI_PROMPT
      .replace('{location}', formData?.location?.properties?.formatted) 
      .replace('{totalDays}', formData?.noOfDays)
      .replace('{traveler}', formData?.traveler)
      .replace('{budget}', formData?.budget)
      .replace('{totalDays}', formData?.noOfDays);

    console.log("Câu lệnh gửi đi:", FINAL_PROMPT);

    try {
      // Gửi yêu cầu lên Local Server của LM Studio
      const response = await axios.post('http://127.0.0.1:1234/v1/chat/completions', {
        model: "phi-3.1-mini-4k-instruct", 
        messages: [
          { 
            role: "system", 
            content: "You are a professional travel planner. You must output EXACTLY a valid JSON object. Generate the FULL and COMPLETE JSON itinerary for all requested days. DO NOT use placeholders like '...' or 'continue with'. DO NOT truncate the response. ALL property names and string values MUST be enclosed in double quotes. No conversational text." 
          },
          { 
            role: "user", 
            content: FINAL_PROMPT 
          }
        ],
        temperature: 0.2,
        max_tokens: -1, 
        stream: false
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      let aiResultText = response.data.choices[0].message.content;
      console.log("Chuỗi thô nhận về từ AI:", aiResultText);
      
      // 1. Làm sạch chuỗi: Loại bỏ các ký tự bọc markdown cụ thể như ```json hoặc ``` nếu có
      aiResultText = aiResultText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      // 2. Tiến hành parse JSON an toàn
      const parsedData = JSON.parse(aiResultText);
      console.log("Kết quả JSON đã parse thành công:", parsedData);
      
      // Gọi hàm lưu vào Database Firebase
      await SaveAiTrip(parsedData);
      
    } catch (error) {
      console.error("Chi tiết lỗi xử lý dữ liệu:", error);
      
      // Gợi ý thêm nếu parse vẫn lỗi do AI sinh thiếu ngoặc hoặc lỗi cấu trúc
      if (error instanceof SyntaxError) {
        toast("AI trả về JSON sai cấu trúc. Hãy thử ấn 'Generate Trip' lại lần nữa!");
      } else {
        toast("Lỗi xử lý dữ liệu từ AI. Hãy xem Console!");
      }
      setLoading(false);
    }
  };

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10 text-left w-full mx-auto'>
      
      <h2 className='font-bold text-3xl'>Tell us your travel preferences</h2>
      <p className='mt-3 text-gray-500 text-xl'>
        Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.
      </p>

      <div className='mt-20 flex flex-col gap-10'>
        
        {/* Ô chọn Điểm đến */}
        <div className='w-full'>
          <h2 className='text-xl my-3 font-medium'>What is destination of choice?</h2>
          <div className='w-full'>
            <GeoapifyContext apiKey={import.meta.env.VITE_GEOAPIFY_API_KEY}>
              <GeoapifyGeocoderAutocomplete
                placeholder="Select destination..."
                placeSelect={(value) => {
                  handleInputChange('location', value);
                }}
              />
            </GeoapifyContext>
          </div>
        </div>

        {/* Ô nhập Số ngày */}
        <div className='w-full'>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
          <input 
            type="number" 
            placeholder="Ex.3" 
            onChange={(e) => handleInputChange('noOfDays', e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2.5 px-3 text-base outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

      </div>

      {/* Phần chọn Budget */}
      <div>
        <h2 className='text-xl my-3 font-medium mt-16'>What is Your Budget?</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-5'>
          {SelectBudgetOptions.map((item, index) => (
            <div key={index} 
              onClick={() => handleInputChange('budget', item.title)}
              className={`p-4 border cursor-pointer rounded-xl hover:shadow-lg transition-all
                ${formData?.budget === item.title && 'shadow-lg border-black border-2'}
              `}>
              <h2 className='text-4xl'>{item.icon}</h2>
              <h2 className='font-bold text-lg mt-2'>{item.title}</h2>
              <h2 className='text-sm text-gray-500'>{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      {/* Phần chọn Travelers */}
      <div>
        <h2 className='text-xl my-3 font-medium mt-16'>Who do you plan on traveling with on your next adventure?</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-5'>
          {SelectTravelesList.map((item, index) => (
            <div key={index} 
              onClick={() => handleInputChange('traveler', item.people)}
              className={`p-4 border cursor-pointer rounded-xl hover:shadow-lg transition-all
                ${formData?.traveler === item.people && 'shadow-lg border-black border-2'}
              `}>
              <h2 className='text-4xl'>{item.icon}</h2>
              <h2 className='font-bold text-lg mt-2'>{item.title}</h2>
              <h2 className='text-sm text-gray-500'>{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      {/* Nút Generate Trip */}
      <div className='my-10 justify-end flex'>
        <button 
          onClick={OnGenerateTrip}
          disabled={loading}
          className='bg-black text-white px-6 py-3 rounded-md font-medium text-lg hover:bg-gray-800 transition disabled:bg-gray-400'>
          {loading ? "Generating..." : "Generate Trip"}
        </button>
      </div>

      {/* Dialog Đăng nhập Google */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center text-center gap-4">
            <img src="/logo.svg" alt="logo" className="h-12 w-12" />
            <h2 className='font-bold text-xl'>Sign In With Google</h2>
            <p className='text-gray-600'>Sign in to the App with Google authentication securely</p>
            
            <Button 
              onClick={login}
              className="w-full mt-4 flex gap-4 items-center justify-center bg-black text-white hover:bg-gray-800">
              <FcGoogle className='h-6 w-6'/> 
              Sign In With Google
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  )
}