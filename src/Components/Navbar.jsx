import React, { useContext, useEffect, useState } from 'react'
import { CiMenuFries } from "react-icons/ci";
import { MdCloseFullscreen } from "react-icons/md";
import { FaCartShopping } from "react-icons/fa6";
import { SiStyleshare } from "react-icons/si";
import { Link } from 'react-router-dom';
import { ShopContext } from './ShopContext';
const Navbar = () => {
  const {cart} = useContext(ShopContext)
  // scrolled
  const [scrolled, setScroll] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.screenY > 50)
    }
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])
  // click menu
  const [isOpenClick, setIsOpenClick] = useState(false)
  // active nav
  const [isActiveNav, setIsAtiveNav] = useState('home');
  return (
    <section className={` w-full top-0 left-0 z-50 shadow-md shadow-red-400 backdrop-blur-3xl fixed ${scrolled ? '' : ''}`}>
      <nav className='flex justify-between items-center container h-14'  data-aos='fade-down' data-aos-delay='600'>
        {/* logo */}
        <div className='flex items-center justify-center gap-2'>
          <SiStyleshare size={20} />
          <Link to={'/'} className='font-title'>styles dev</Link>
        </div>
        {/* menu */}
        <div className='py-14 hidden lg:block'>
          <div className='flex justify-between items-center gap-7'>
            <Link to={'/'} onClick={() => setIsAtiveNav('home')} className='font-text'>{isActiveNav === 'home' ? <hr /> : <></>} home </Link>
            <Link to={'/product'} onClick={() => setIsAtiveNav('product')} className='font-text'>{isActiveNav === 'product' ? <hr /> : <></>} product </Link>
            <Link to={'/category'} onClick={() => setIsAtiveNav('category')} className='font-text'>{isActiveNav === 'category' ? <hr /> : <></>} category </Link>
            <Link to={'/style'} onClick={() => setIsAtiveNav('style')} className='font-text'>{isActiveNav === 'style' ? <hr /> : <></>} style </Link>
            <Link to={'/services'} onClick={() => setIsAtiveNav('services')} className='font-text'>{isActiveNav === 'services' ? <hr /> : <></>} services </Link>
          </div>
        </div>
        {/* click btn */}
        <div className='py-4 flex justify-between items-center gap-3'>
          {/* shopping cart */}
          <Link to={'/cart'} className='relative'>
            <FaCartShopping className='text-2xl w-9 h-9 rounded-full text-black px-2 py-2 hover:scale-95 duration-300 transition-all hover:bg-red-500 hover:text-white' />
            <span className='absolute -top-2 right-1 text-xl'>{cart.length}</span>
          </Link>
          {/* login products */}
          <button className='btn'>login/register</button>
          {/* click menu */}
          <button className='lg:hidden block'>
            {
              isOpenClick ?
              <MdCloseFullscreen size={25} className='text-black hover:scale-95 duration-300 transition-all' onClick={()=> setIsOpenClick(!isOpenClick)}/>
              :
              <CiMenuFries size={25} className='text-black hover:scale-95 duration-300 transition-all' onClick={()=> setIsOpenClick(!isOpenClick)}/>
            }
          </button>
        </div>
      </nav>
      {/* click menu */}
      <div className={` w-full absolute lg:hidden py-14 top-14 transition-all duration-300 bg-red-500 shadow-md shadow-gray-400 backdrop-blur-3xl ${isOpenClick ? 'left-0' : '-left-[2000px]'}`}>
        <div className='flex flex-col justify-center items-center space-y-5'>
          <Link to={'/'} onClick={() => setIsAtiveNav('home')} className='font-text'>{isActiveNav === 'home' ? <hr /> : <></>} home </Link>
          <Link to={'/proudct'} onClick={() => setIsAtiveNav('proudct')} className='font-text'>{isActiveNav === 'proudct' ? <hr /> : <></>} proudct </Link>
          <Link to={'/category'} onClick={() => setIsAtiveNav('category')} className='font-text'>{isActiveNav === 'category' ? <hr /> : <></>} category </Link>
          <Link to={'/style'} onClick={() => setIsAtiveNav('style')} className='font-text'>{isActiveNav === 'style' ? <hr /> : <></>} style </Link>
          <Link to={'/services'} onClick={() => setIsAtiveNav('services')} className='font-text'>{isActiveNav === 'services' ? <hr /> : <></>} services </Link>
        </div>
      </div>
    </section>
  )
}

export default Navbar