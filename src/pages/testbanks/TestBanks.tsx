import React from 'react'
import "../../styles/page/testbanks.scss"
import HeroTestBanks from './uitils/HeroTestBanks'
import Banks from './uitils/Banks'
import { Helmet } from 'react-helmet-async'

const TestBanks:React.FC = () => {
  return (
    <main className='test-banks-wrapper'>
      <Helmet>
        <title>Dərsliklər və Test Bankları</title>
      </Helmet>
        <div className="test-banks">
            <HeroTestBanks />
            <Banks />
        </div>
    </main>
  )
}

export default TestBanks