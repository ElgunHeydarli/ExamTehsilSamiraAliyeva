import React from 'react'
import { ExamCategory, ExamInterface } from '../../../config/ExamsTypes'
import GetDownButton from '../../../ui/GetDownButton';
import { FaAnglesRight } from 'react-icons/fa6';

type Props = {
    finded: ExamInterface;
}

const HeroInner: React.FC<Props> = ({ finded }) => {
    return (
        <section className='hero-inner-exam'>
            <svg className='gradient' width="493" height="454" viewBox="0 0 493 454" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.8647 379.287C1.21951 502.479 -103.99 535.399 -155.389 536.46L-173.896 544.897L-345.423 460.801C-155.767 179.192 225.151 -383.215 231.572 -379.965C237.994 -376.715 407.975 -265.754 492.163 -210.681C472.948 -187.396 417.135 -134.695 347.605 -110.167C260.693 -79.5077 287.949 88.6582 181.404 140.27C74.8596 191.881 22.9212 225.298 10.8647 379.287Z" fill="url(#paint0_linear_580_7561)" fillOpacity="0.08" stroke="url(#paint1_linear_580_7561)" strokeOpacity="0.2" strokeWidth="0.5" />
                <defs>
                    <linearGradient id="paint0_linear_580_7561" x1="272.345" y1="267.307" x2="-25.8841" y2="54.52" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" />
                        <stop offset="0.593941" stopColor="#809DFF" />
                        <stop offset="1" stopColor="#062151" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_580_7561" x1="-234.937" y1="539.634" x2="365.1" y2="-301.34" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" stopOpacity="0.72" />
                        <stop offset="1" stopColor="white" stopOpacity="0.46" />
                    </linearGradient>
                </defs>
            </svg>
            <svg className='gradient-two' width="448" height="454" viewBox="0 0 448 454" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M482.298 -31.994C491.943 -155.185 597.153 -188.106 648.552 -189.167L667.059 -197.604L838.586 -113.508C648.93 168.102 268.012 730.508 261.59 727.258C255.169 724.008 85.1878 613.048 1.00011 557.974C20.2152 534.689 76.0279 481.988 145.558 457.46C232.47 426.801 205.214 258.635 311.759 207.023C418.303 155.412 470.242 121.995 482.298 -31.994Z" fill="url(#paint0_linear_580_7562)" fillOpacity="0.08" stroke="url(#paint1_linear_580_7562)" strokeOpacity="0.2" strokeWidth="0.5" />
                <defs>
                    <linearGradient id="paint0_linear_580_7562" x1="220.817" y1="79.9857" x2="519.047" y2="292.773" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" />
                        <stop offset="0.593941" stopColor="#809DFF" />
                        <stop offset="1" stopColor="#062151" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_580_7562" x1="728.1" y1="-192.34" x2="128.063" y2="648.633" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" stopOpacity="0.72" />
                        <stop offset="1" stopColor="white" stopOpacity="0.46" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="left-title-content">
                <div className="top">
                    <h1>{finded?.title}</h1>
                    <p>{finded?.description}</p>
                </div>
                <GetDownButton />
            </div>
            <div className="right-categories-content">
                <span>Alt kateqoriya</span>
                <div className="categories">
                    {finded?.alt_categories?.map((c: ExamCategory) => (
                        <div
                            key={c?.id} className='category-item'>
                            <p>{c?.title}</p>
                            <div className="right-inner-icon-wrapper">
                                <FaAnglesRight className='right-inner-icon' />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HeroInner