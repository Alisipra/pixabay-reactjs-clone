import React from "react";
import { Download, Heart, Eye } from "lucide-react";
const ImageCard = ({ onToggleFavourite, img, isFavourite }) => {
  return (
    <>
      <div className="group relative break-inside-auto mb-4 cursor-pointer">
        <div className="relative overflow-hidden rounded-lg bg-zinc-800">
          <img
            src={img.webformatURL}
            className="w-full h-auto group-hover:scale-110 transition-transform duration-700 ease-out"
            loading="lazy"
            alt=""
          />
          
          <div className="absolute inset-0 bg-linear-to-t from-black/90  via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center justify-between ">
                <div className="gap-2 flex items-center ">
                  <div className="w-7 h-7 rounded-full bg-linear-to-br from-violet-600 to-purple-600 flex items-center justify-center  text-xs font-bold text-white">
                    {img.user.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white font-semibold ">{img.user}</span>
                </div>

                <div className="flex items-center gap-2 text-white text-sm">
                  <span className="flex items-center gap-1"><Heart size={18} fill="currentColor" className="text-red-600"/>
                    {img.likes}
                  </span>
                  <span className="text-violet-500 flex items-center gap-1">
                    <Eye size={15}/> {img.views}
                  </span>
                </div>

              </div>
            </div>
          </div>
        <button className="absolute top-2 right-2 bg-black/60 backdrop-blur-2xl text-white p-2 rounded-md opacity-0 group-hover:opacity-100 transition hover:bg-black/50 cursor-pointer">
          <Download size={16}/>
        </button>
        <button 
          onClick={(e)=>{e.stopPropagation();onToggleFavourite(img)}}
        className="absolute top-2 left-2 bg-black/50 backdrop-blur-2xl text-white p-2 rounded-md hover:bg-black/30 transition opacity-0 group-hover:opacity-100 cursor-pointer">
          <Heart size={16} fill={isFavourite ? "currentColor":"none"}
          className={isFavourite ? "text-red-400":"text-white"}
          />
        </button>

        </div>
      </div>
    </>
  );
};

export default ImageCard;
