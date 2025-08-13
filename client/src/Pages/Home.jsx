import React from 'react'
import Banner from '../Componenets/Banner'
import Categories from '../Componenets/Categories'
import BestSeller from '../Componenets/BestSeller'
import BottomBanner from '../Componenets/BottomBanner'
import SubscriptionLetter from '../Componenets/SubscriptionLetter'
import Footer from '../Componenets/Footer'

const Home = () => {
  return (
    <div className='mt-10'>
      <Banner />
      <Categories/>
      <BestSeller/>
      <BottomBanner/>
      <SubscriptionLetter/>
      
    </div>
  )
}

export default Home
