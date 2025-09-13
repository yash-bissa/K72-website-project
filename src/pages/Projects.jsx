import React from 'react'
import ProjectCard from '../Components/Projects/ProjectCard'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Projects = () => {

  const projects = [{
    image1:'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg'
  },{
    image1:'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  }, {
    image1:'https://k72.ca/uploads/caseStudies/COUP_FUMANT/CF_thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg'
  }]

  gsap.registerPlugin(ScrollTrigger)

   useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 0.6
      },
      scrollTrigger: {
        trigger: '.main',
        markers:false,
        start: 'top 70%',
        end: 'top -140%',
        scrub: true
      }
    })
  })

  return (
    <div className='p-3 mb-[4vh]'>
      <div className=' pt-[45vh] '>
        <h2 className='text-black text-[10vw] font-[font2] uppercase  '>Projets</h2>
      </div>
      <div className='-mt-5 main'>
        {projects.map(function(elem,idx){
          return <div key={idx} className='hero w-full h-[600px] mb-4 flex gap-4 '>
          <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div>
        })}

      </div>
    </div>
  )
}

export default Projects