import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=""/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Welcome to our store, your trusted place for fashion and lifestyle products.We provide high-quality items with smooth and secure online shopping.We always aim to give the best experience to our customers.</p>
          <p>We provide a modern e-commerce platform with quality products and affordable prices.Our website is designed for easy navigation, secure payments, and fast delivery.We always focus on customer satisfaction and better shopping experience.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to provide high-quality products at affordable prices.We aim to make online shopping simple, secure, and convenient for everyone.Customer satisfaction and trust are our top priorities.We strive to give every customer the best shopping experience.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20 gap-8'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-lg text-gray-800'>Quality Assurance:</b>
          <p className='text-gray-800'>We ensure that every product meets high quality standards before delivery.All items are carefully checked to provide the best experience to our customers.Quality and customer satisfaction are always our top priorities.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-lg text-gray-800'>Convenience:</b>
          <p className='text-gray-800'>We focus on making online shopping simple and convenient.Our website allows you to browse, select, and order products quickly.Enjoy hassle-free shopping with fast and reliable service.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-lg text-gray-800'>Exceptional Customer Service:</b>
          <p className='text-gray-800'>We believe that great customer service builds trust and loyalty.Our team is dedicated to helping customers with quick responses and friendly support.We always work hard to give the best experience to every user.</p>
        </div>

      </div>
      <NewsletterBox/>

    </div>
  )
}

export default About
