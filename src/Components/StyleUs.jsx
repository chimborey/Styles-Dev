import React from 'react'
import S1 from '../assets/s1.png'
import { Link } from 'react-router-dom'
const StyleUs = () => {
  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='mt-12 container'>
        {/* styles */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* hero-right-img */}
          <div data-aos='fade-up' data-aos-delay='900'>
            <img src={S1} alt="" className='w-96 h-96 hover:scale-95 duration-300 transition-all cursor-not-allowed' />
          </div>
          {/* hero-left-text */}
          <div className='flex flex-col justify-center'>
            <span className='span-group' data-aos='fade-up' data-aos-delay='300'>limites times offers</span>
            <h3 className="font-group" data-aos='fade-up' data-aos-delay='600'>25% of all fashion favorite <br /> - limites time.</h3>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur maiores rem doloribus iusto ad aut. Rem cumque, soluta dignissimos, placeat architecto maxime assumenda impedit harum accusamus corporis dolores nesciunt debitis, quaerat repellat deleniti eaque at cupiditate dicta. Dolores, dignissimos excepturi ab voluptatem beatae optio asperiores cumque aliquid officia nulla! Odit iure minus magnam ad rem. Tempore tenetur minima enim. Sint illo reprehenderit, aut reiciendis facilis repudiandae illum amet numquam sequi officia id quasi repellat iure aliquid, assumenda impedit esse!</p>
            <div data-aos='fade-up' data-aos-delay='1200'>
              <Link to={'/product'} className='btn mt-5'>shop now</Link>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default StyleUs