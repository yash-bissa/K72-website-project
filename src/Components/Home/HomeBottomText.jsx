import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 pb-2'>
        <Link className='text-[5vw] uppercase border-3 border-white rounded-full px-10 pt-1.5 leading-[5.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50]' to='/projects'>Projects</Link>
        <Link className='text-[5vw] uppercase border-3 border-white rounded-full px-10 pt-1.5 leading-[5.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50]' to='/agence'>Agence</Link>
    </div>
  )
}

export default HomeBottomText