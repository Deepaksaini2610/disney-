import React from 'react'
import ImageSlider from './ImageSlider'

const Home = () => {
  return (
    <div
    className='z-50 mt-10'
     style={{backgroundColor:"gray",position:"relative",color:"red",border:"2px solid red",top:"72px" }}>
        <ImageSlider/>
    </div>
  )
}

export default Home