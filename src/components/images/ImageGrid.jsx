import React from "react";
import ImageCard from "./ImageCard";

const ImageGrid = ({ images }) => {
  let onToggleFavourite = () => {}
  let isFavouriteChecked = () => {}
  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {images.map((img, idx) => (
          <ImageCard
            key={idx}
            img={img}
            onToggleFavourite={onToggleFavourite}
            isFavourite={isFavouriteChecked(img.id)}
          />
        ))}
      </div>
    </>
  );
};

export default ImageGrid;
