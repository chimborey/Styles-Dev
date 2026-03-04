import React from 'react'
import CategoryUs from '../Components/CategoryUs'
import ProductList from '../Components/ProductList'
import ServiceUs from '../Components/ServiceUs'
import Hero from '../Components/Hero'
import StyleUs from '../Components/StyleUs'

const Home = () => {
  return (
    <main>
      <Hero />
      <ProductList />
      <CategoryUs />
      <StyleUs />
      <ServiceUs />
    </main>
  )
}

export default Home