import React, { useContext } from 'react'
import { TbTrashFilled } from "react-icons/tb";
import { ShopContext } from './ShopContext';
const CartItems = ({items}) => {
      const {increaseQuantity, decreaseQuantity, removeFormCart} = useContext(ShopContext)
  return (
      <section className='flex justify-between items-center space-y-5'>
            <div className='flex gap-2 items-center'>
                  <img src={items.img} alt="" className='w-16 h-16 rounded-lg hover:scale-95 duration-300 transition-all cursor-pointer mt-4'/>
                  <div className='flex flex-col '>
                        <h3 className="span-group">{items.title}</h3>
                        <TbTrashFilled size={25} className='text-red-500 hover:scale-95 duration-300 transition-all cursor-not-allowed' onClick={()=> removeFormCart (items.id)}/>
                  </div>
            </div>

            <div className='flex justify text-center items-center gap-3'>
                  <button className='text-2xl w-7 text-center mx-auto flex justify-center h-7 px-2 rounded-full bg-red-500 text-white' onClick={()=> decreaseQuantity(items.id)}>-</button>
                  <button>{items.amount}</button>
                  <button className='text-2xl w-7 text-center mx-auto flex justify-center h-7 px-2 rounded-full bg-red-500 text-white' onClick={()=> increaseQuantity(items.id)}>+</button>
            </div>
            <div>
                  <span className='price-group'>${items.price}</span>
            </div>
            <div>
                  <span>${parseFloat(items.price * items.amount).toFixed(2)}</span>
            </div>
      </section>
  )
}

export default CartItems