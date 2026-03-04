import React from 'react'
import H1 from '../assets/h1.png'
const Hero = () => {
  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='container mt-12'>
        {/* hero */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* hero-left-text */}
          <div  data-aos='fade-up' data-aos-delay='900' className='flex flex-col justify-center'>
            <div className='flex flex-col justify-center items-start overflow-hidden px-4 py-4 space-y-4 w-full bg-yellow-800 rounded-lg hover:scale-95 duration-300 transition-all cursor-not-allowed'>
              <h3 className='font-title'>shop, click, <span className='text-gray-800 text-md font-thin'><i>smile!</i></span> - your ultimate <br /> shopping destination</h3>
              <p className="font-desc">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur maiores rem doloribus iusto ad aut. Rem cumque, soluta dignissimos, placeat architecto maxime assumenda impedit harum accusamus corporis dolores nesciunt debitis, quaerat repellat deleniti eaque at cupiditate dicta. Dolores, dignissimos excepturi ab voluptatem beatae optio asperiores cumque aliquid officia nulla! Odit iure minus magnam ad rem. Tempore tenetur minima enim. Sint illo reprehenderit, aut reiciendis facilis repudiandae illum amet numquam sequi officia id quasi repellat iure aliquid, assumenda impedit esse!</p>
            </div>
          </div>
          {/* hero-right-img */}
          <div data-aos='fade-up' data-aos-delay='900'>
            <img src={H1} alt="" className='w-96 h-96 hover:scale-95 duration-300 transition-all cursor-not-allowed' />
          </div>
        </div>
      </main>
    </section>
  )
}

export default Hero