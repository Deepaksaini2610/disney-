import React, { useEffect, useState } from 'react'
const sliderData = [
  {
    sourceurl: "src/assets/slider-badging.jpg",
  },
  {
    sourceurl: "src/assets/slider-scale.jpg",
  },
  {
    sourceurl: "src/assets/slider-scales.jpg",
  },
  {
    sourceurl: "src/assets/slider-badag.jpg",
  },
];
const ImageSlider = () => {
    const [data,setData] = useState(sliderData)
    const [slideCount,setSlideCount] = useState(0)
    
    const intervalId = setInterval(() => {
        if(slideCount < 3){
        setSlideCount(slideCount+1)
        }
        if(slideCount === 3){
            setSlideCount(0)
        }
       
    }, 2000);

    setTimeout(() => {
      clearInterval(intervalId)
    }, 1000);
  return (
    <div className='z-50'>
        <div>
            <img 
            className='w-screen h-100'
            
            src={data[slideCount].sourceurl}/>
        </div>
    </div>
  )
}

export default ImageSlider