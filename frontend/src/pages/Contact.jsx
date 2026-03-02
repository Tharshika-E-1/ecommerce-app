import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt=""/>
        <div className='flec flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600 mt-6'>Our Store</p>
          <p className='leading-8 space-y-2 text-gray-500 mt-6'>Forever Store Pvt Ltd <br/>Coimbatore, Tamil Nadu, India</p>
          <p className='leading-8 text-gray-500'>Phone: +91-1234567890 <br/>Email: admin@forever.com</p>
          <p className='leading-8 font-semibold text-xl text-gray-600 mt-9'>Careers at Forever</p>
          <p className='leading-8 text-gray-500 mt-4'>Learn more about our teams and job openings.</p>
          <button className='border border-black px-8 py-4 text-sm mt-10 hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>

      </div>
      <NewsletterBox/>
    </div>
  )
}

export default Contact
