import React, { useEffect } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Home from './Page/Home'
import Header from './Page/Header'
import Footer from './Page/Footer'
import Category from './Page/Category'
import ProductDetail from './Page/ProductDetail'
import Services from './Page/Services'
import ProductList from './Components/ProductList'
import Cart from './Page/Cart'
import Style from './Page/Style'
import CategoryDetail from './Page/CategoryDetail'
import { ToastContainer } from 'react-toastify'
const App = () => {
  useEffect(()=>{
    AOS.init({
      duration: 1000,
       offset: 100,
       once: false
    })
  }, [])
  return (
    <BrowserRouter>
    <ToastContainer />
    <Header />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/category' element={<Category />}></Route>
      <Route path='/category/:id' element={<CategoryDetail />}></Route>
      <Route path='product' element={<ProductList />}></Route>
      <Route path='/product/:id' element={<ProductDetail />}></Route>
      <Route path='/cart' element={<Cart />}></Route>
      <Route path='/style' element={<Style />}></Route>
      <Route path='/services' element={<Services />}></Route>
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App