import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { categoryData } from '../data'
import { ShopContext } from '../Components/ShopContext'

const ProductDetail = () => {
  const { addToCart } = useContext(ShopContext)
  const { id } = useParams()
  const category = categoryData.find((category) => category.id === parseInt(id))
  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='mt-12 container'>
        {/* details */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div data-aos='fade-up' data-aos-delay='600'>
            <img src={category.img} alt="" className='w-96 h-96 rounded-lg hover:scale-95 duration-300 transition-all shadow' />
          </div>

          <div className='flex flex-col justify-center space-y-4'>
            <h3 className="font-group" data-aos='fade-up' data-aos-delay='300'>{category.title}</h3>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='600'>{category.desc}</p>
            <div className='flex justify-between items-center' data-aos='fade-up' data-aos-delay='900'>
              <h5 className="price-group">${category.price}</h5>
              <button className='btn' onClick={() => addToCart(category, id)}>add to cart</button>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default ProductDetail