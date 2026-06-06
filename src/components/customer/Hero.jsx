import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className='flex flex-col items-center justify-center mx-auto max-w-5xl gap-9 px-5 mt-16'>
      
      <h1 className="font-extrabold text-[52px] text-center leading-tight tracking-tight">
        <span className="text-[#f56551]">Discover Your Next Adventure with AI:</span> <br></br>
        <span className="text-black">Personalized Itineraries at Your Fingertips</span>
      </h1>
    

      <Link to="/create-trip">
        <button className="bg-black text-white px-8 py-3 rounded-xl font-medium text-lg hover:bg-gray-800 transition">
          Get Started, It's Free
        </button>
      </Link>
      <img 
            src='/Landing.png' 
            className='-mt-20' 
        />
    </div>
  );
}