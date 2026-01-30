import React, { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';

const Cards = ({ title, price, image, buttonColor, borderColor }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className={`w-[360px] rounded-[50px] p-6 shadow-2xl border-2 ${borderColor ? borderColor : 'border-black'}`}>
      
      <div className="relative rounded-[40px] flex justify-center items-center h-[280px]">
        <button 
          onClick={() => setLiked(!liked)}
          className="absolute top-6 right-6">
          <Heart
            size={32}
            className={`stroke-[1.5px] transition-colors duration-300 ${liked ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}/>
        </button>

        <img src={image} alt={title} className="w-full h-full object-contain"/>
      </div>

      <div className="mt-8 px-2">
        <h2 className="text-[19px] font-bold text-black leading-tight">{title}</h2>
        <p className="text-[20px] font-bold text-black mt-2">{price}</p>
        <p className="text-[14px] text-gray-600 leading-snug mt-4 font-medium pr-10">
          I lost left shoe, don’t need this one anymore. Please buy it.
        </p>
      </div>

      <button
        className={`mt-8 w-full ${buttonColor} h-[85px] rounded-[40px] border-b-10 cursor-pointer flex items-center justify-center gap-4 text-black/70 font-semibold border border-gray-400 shadow-inner hover:brightness-95 transition-all`}>
        <ShoppingCart size={32} className="text-black/60"/>
        <span className="text-[20px]">Add to cart</span>
      </button>
    </div>
  )
}

export default Cards;