import React from 'react'
import MenuButton from './MenuButton'
import SocialHeader from './SocialHeader'

type Props = {
  buttonRef: React.RefObject<HTMLDivElement | null>;
}

const Left:React.FC<Props> = ({ buttonRef }) => {
  return (
    <section className='left-section'>
        <MenuButton buttonRef={buttonRef} />
        <SocialHeader />
    </section>
  )
}

export default Left