import React from 'react'

const ProjectCard = (props) => {
  return (
    <>
          <div className='w-1/2 h-full group transition-all relative rounded-none hover:rounded-4xl overflow-hidden '>
          <img className='h-full w-full object-cover' src={props.image1} alt="" />
          <div className='opacity-0 group-hover:opacity-100 absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/30'>
            <h2 className='uppercase text-4xl font-[font1] border-2 rounded-full p-3' >voir le projets</h2>
          </div>
          </div>
          <div className='w-1/2 h-full group transition-all relative rounded-none hover:rounded-4xl overflow-hidden'>
          <img className='h-full w-full object-cover' src={props.image2} alt="" />
          <div className='opacity-0 group-hover:opacity-100 absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/30'>
            <h2 className='uppercase text-4xl font-[font1] border-2 rounded-full p-3' >voir le projets</h2>
          </div>
          </div>
        </>
  )
}

export default ProjectCard