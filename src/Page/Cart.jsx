import React, { useContext } from 'react'
import { FaTrashAlt } from "react-icons/fa";
import { ShopContext } from '../Components/ShopContext';
import CartItems from '../Components/CartItems';
import { FaBasketShopping } from "react-icons/fa6";
const Cart = () => {
  const {cart, total, quantity, clearCart} = useContext (ShopContext)
  return (
    <section className='w-full overflow-hidden py-14'>
      <main className='mt-12 container' data-aos='zoom-in' data-aos-delay='900'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* cart-left */}
          <div className='flex flex-col space-y-5'>
            {/* left01 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <h3 className="font-group">shopping cart</h3>
              <h3 className="price-group">items: {quantity}</h3>
              <FaTrashAlt size={25} className='text-red-500 cursor-not-allowed' onClick={clearCart}/>
            </div>
            {/* left02 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <span className="span-group">products</span>
              <span className="span-group">quantity</span>
              <span className="span-group">price</span>
              <span className="span-group">total</span>
            </div>
            {/* left03 */}
            <div>
              {
                cart.length > 0?
                (
                  cart.map((items)=> <CartItems key={items} items={items}/>)
                )
                :
                (
                  <div className='flex justify-center flex-col items-center mt-7'>
                    <h3 className="font-group">add to products</h3>
                    <FaBasketShopping size={87} className='text-yellow-600'/>
                  </div>
                )
              }
            </div>
          </div>
          {/* cart-rihgt */}
          <div className='flex flex-col bg-blue-200 rounded-lg w-full h-96 py-3 px-3'>
            {/* right01 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <span className="span-group">cart summary</span>
              <span className="span-group">styles dev</span>
            </div>
            {/* right02 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <span className="price-group">items:</span>
              <span className="price-group">{quantity}</span>
            </div>
            {/* right03 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <span className="span-group">subtotal:</span>
              <span className="span-group">${isNaN(total) ? 0 : total}</span>
            </div>
            {/* right04 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <span className="span-group">delivery:</span>
              <span className="price-group">free</span>
            </div>
            {/* right05 */}
            <div className='flex justify-between items-center border-b border-blue-400 py-3 w-full'>
              <span className="span-group">total:</span>
              <span className="span-group"> ${isNaN(total) ? 0 : total}</span>
            </div>
            {/* right06 */}
            <div className='mt-7 mx-auto'>
              <button className='btn'>checkout</button>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default Cart