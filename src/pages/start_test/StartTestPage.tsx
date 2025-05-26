import React from 'react'
import TitleComponent from '../../ui/TitleComponent'
import "../../styles/page/start_test.scss"
import ButtonComponent from '../../ui/ButtonComponent'

const StartTestPage: React.FC = () => {
  return (
    <main className='start-test-page-wrapper'>
      <div className="start-test-page">
        <TitleComponent title='Test imtahanı' customStyle={{ justifyContent: "flex-start" }} />
        <div className="container-testpage">
          <div className="content">
            <img src="/handraw.svg" className='image-vector' alt="vector" />
            <article className="text-content">
              <h2>Məktəbəqədər təhsil üzrə işə qəbul test imtahanı!</h2>
              <p>Lorem Ipsumis simply dummy text of the printing and typesetting industry.</p>
            </article>
            <ButtonComponent title='Testə başla' href='/suallar' class_name='button-start-test' />
          </div>
        </div>
      </div>
    </main>
  )
}

export default StartTestPage