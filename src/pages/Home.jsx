import React from 'react'
import Video from '../Components/Home/Video'
import HomeBottomText from '../Components/Home/HomeBottomText'
import HomeHeroText from '../Components/Home/HomeHeroText'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Home = () => {
  return (
    <div>
        <div className=' h-screen w-screen fixed'>
          <Video/>
        </div>
        <div className='h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between'>
            <HomeHeroText/>
            <HomeBottomText/>
        </div>
    </div>
  )
}

export default Home