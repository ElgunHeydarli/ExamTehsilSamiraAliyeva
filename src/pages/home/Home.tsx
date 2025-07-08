import React from 'react'
import Hero from './uitils/Hero'
import "../../styles/page/home.scss"
import OnlineLessons from './uitils/OnlineLessons'
import Announcements from './uitils/Announcements'
import News from './uitils/News'
import TestBanks from './uitils/TestBanks'
import Form from './uitils/Form'
import HomeCards from './uitils/HomeCards'

const Home: React.FC = () => {
  return (
    <div className='home'>
        <title>Təhsil - Ana səhifə</title>
      <Hero />
      <OnlineLessons />
      <Announcements />
      <News />
      <TestBanks />
      <Form />
      <HomeCards />
    </div>
  )
}

export default Home