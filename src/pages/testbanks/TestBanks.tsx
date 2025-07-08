import React from 'react'
import "../../styles/page/testbanks.scss"
import HeroTestBanks from './uitils/HeroTestBanks'
import Banks from './uitils/Banks'

const TestBanks:React.FC = () => {
  return (
    <main className='test-banks-wrapper'>
        <title>Dərsliklər və Test Bankları</title>
        <div className="test-banks">
            <HeroTestBanks />
            <Banks />
        </div>
    </main>
  )
}

export default TestBanks