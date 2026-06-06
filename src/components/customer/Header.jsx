import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FcGoogle } from "react-icons/fc";
import axios from 'axios';

function Header() {
  // Lấy thông tin user từ localStorage
  const user = JSON.parse(localStorage.getItem('user'));
  
  // State quản lý việc đóng/mở popup đăng nhập
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    console.log(user);
  }, []);

  // Hàm xử lý đăng nhập Google
  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log(error)
  });

  // Gọi API Google để lấy thông tin Profile sau khi có Token
  const GetUserProfile = async (tokenInfo) => {
    console.log("HERE", tokenInfo);
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
      headers: {
        Authorization: `Bearer ${tokenInfo?.access_token}`,
        Accept: 'Application/json'
      }
    }).then((resp) => {
      console.log(resp);
      // Lưu thông tin vào localStorage và tải lại trang để cập nhật Header
      localStorage.setItem('user', JSON.stringify(resp.data));
      setOpenDialog(false);
      window.location.reload();
    });
  };

  return (
    <div className='p-3 shadow-sm flex justify-between items-center px-5'>
      {/* Logo */}
      <a href='/'>
        <img src='/logo.svg' alt='Logo' className='cursor-pointer' />
      </a>

      <div>
        {user ? (
          // HIỂN THỊ KHI ĐÃ ĐĂNG NHẬP
          <div className='flex items-center gap-3'>
            {/* THÊM MỚI: Nút Create Trip */}
            <a href='/create-trip'>
              <Button variant="outline" className="rounded-full">+ Create Trip</Button>
            </a>

            {/* Nút My Trips */}
            <a href='/my-trips'>
              <Button variant="outline" className="rounded-full">My Trips</Button>
            </a>
            
            <Popover>
              <PopoverTrigger className='bg-transparent'>
                <img 
                  src={user?.picture} 
                  alt='User Avatar' 
                  className='h-[35px] w-[35px] rounded-full object-cover cursor-pointer' 
                />
              </PopoverTrigger>
              <PopoverContent className="w-40">
                <h2 
                  className='cursor-pointer font-medium hover:text-red-500 transition-all' 
                  onClick={() => {
                    googleLogout();
                    localStorage.clear();
                    window.location.reload();
                  }}>
                  Logout
                </h2>
              </PopoverContent>
            </Popover>
          </div>
        ) : (
          // HIỂN THỊ KHI CHƯA ĐĂNG NHẬP
          <Button onClick={() => setOpenDialog(true)} className="bg-black text-white hover:bg-gray-800 rounded-xl px-5">
            Sign In
          </Button>
        )}
      </div>

      {/* POPUP ĐĂNG NHẬP GOOGLE */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md bg-white">
          
          <DialogHeader>
            <DialogTitle className='flex items-center gap-2 font-bold text-xl text-black'>
              <img src="/logo.svg" alt="logo" className="h-8 w-8" />
              Logoipsum
            </DialogTitle>
            
            <DialogDescription className='text-left mt-4'>
              <span className="block font-bold text-lg text-black mb-1">
                Sign In With Google
              </span>
              
            </DialogDescription>
          </DialogHeader>
          
          <Button 
            onClick={login}
            className="w-full mt-4 flex gap-4 items-center justify-center rounded-xl bg-black text-white hover:bg-gray-800">
            <FcGoogle className='h-6 w-6'/> 
            Sign In With Google
          </Button>

        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Header;