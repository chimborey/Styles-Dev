import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { productData } from '../data'
import { ShopContext } from '../Components/ShopContext'

const ProductDetail = () => {
  const{addToCart} = useContext (ShopContext)
  const {id} = useParams()
  const product = productData.find((product) => product.id === parseInt(id))
  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='mt-12 container'>
        {/* details */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div data-aos='fade-up' data-aos-delay='600'>
            <img src={product.img} alt="" className='w-96 h-96 rounded-lg hover:scale-95 duration-300 transition-all shadow'/>
          </div>
          
          <div className='flex flex-col justify-center space-y-4'>
            <h3 className="font-group" data-aos='fade-up' data-aos-delay='300'>{product.title}</h3>
            <p className="font-desc" data-aos='fade-up' data-aos-delay='600'>{product.desc}</p>
            <div className='flex justify-between items-center' data-aos='fade-up' data-aos-delay='900'>
              <h5 className="price-group">${product.price}</h5>
              <button className='btn' onClick={()=> addToCart(product, id)}>add to cart</button>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default ProductDetail