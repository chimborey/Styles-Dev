import React, { useContext } from 'react'
import { ShopContext } from './ShopContext'
import { Link } from 'react-router-dom'
import { FaCartShopping } from 'react-icons/fa6'
const CategoryUs = () => {
  const {category, addToCart} = useContext(ShopContext)
  return (
      <section className='w-full overflow-hidden py-14 bg-white'>
      <main className='mt-12 container'>
        {/* category-center */}
        <div className='flex flex-col justify-between items-center' data-aos='fade-up' data-aos-delay='600'>
          <h3 className="font-group">featured category in fashion</h3>
          <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum eos quaerat adipisci doloremque illo at, labore dolore nulla sit assumenda minima et ex nemo nostrum eligendi soluta?</p>
        </div>
        {/* category-grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-9'>
          {
            category.map((category) => {
              const { id, title, desc, price, img } = category
              return (
                <div data-aos='fade-up' data-aos-delay='600'>
                  <div key={id} className='w-full relative overflow-hidden bg-blue-300 hover:-translate-y-3 duration-300 transition-all shadow cursor-pointer rounded-lg'>
                    <div className='hover:scale-110 duration-300 transition-all rounded-lg'>
                      <Link to={`/category/${category.id}`}>
                        <img src={img} alt="" className=' w-full h-48' />
                        <FaCartShopping className='w-12 h-12 rounded-full bg-white text-black text-2xl px-3 py-3 hover:bg-red-600 hover:text-white absolute top-1 right-1' onClick={()=> addToCart(category, id)}/>
                      </Link >
                    </div>
                    <div className='flex flex-col items-start justify-center space-y-3 py-3 px-3'>
                      <h3 className="font-group">{title}</h3>
                      <p className="font-desc">{desc}</p>
                      <h5 className='price-group'>${price}</h5>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </main>
    </section>
  )
}

export default CategoryUs