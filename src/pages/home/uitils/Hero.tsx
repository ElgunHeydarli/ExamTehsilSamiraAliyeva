import React from 'react'
import { NavbarCategories, useNavbar } from '../../../hooks/useNavbar'
import { FaAnglesRight } from "react-icons/fa6";

const Hero: React.FC = () => {

    const { Navbar } = useNavbar();

    return (
        <section className='hero-wrapper'>
            <svg className='gradient' width="579" height="543" viewBox="0 0 579 543" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.72944 370.668C-1.67128 516.281 -126.03 555.193 -186.784 556.448L-208.659 566.421L-411.406 467.018C-187.231 134.153 263.017 -530.616 270.608 -526.775C278.199 -522.933 479.117 -391.777 578.628 -326.679C555.916 -299.157 489.945 -236.863 407.76 -207.871C305.028 -171.632 337.246 27.1419 211.309 88.1473C85.372 149.153 23.9803 188.652 9.72944 370.668Z" fill="url(#paint0_linear_428_2609)" fill-opacity="0.08" stroke="url(#paint1_linear_428_2609)" stroke-opacity="0.2" stroke-width="0.5" />
                <defs>
                    <linearGradient id="paint0_linear_428_2609" x1="318.802" y1="238.307" x2="-33.7079" y2="-13.2096" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" />
                        <stop offset="0.593941" stopColor="#809DFF" />
                        <stop offset="1" stopColor="#062151" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_428_2609" x1="-280.811" y1="560.199" x2="428.439" y2="-433.84" gradientUnits="userSpaceOnUse">
                        <stop stopColor="white" stopOpacity="0.72" />
                        <stop offset="1" stopColor="white" stopOpacity="0.46" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="hero">
                <div className="top-title-hero">
                    <h1>Kateqoriyalar</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text</p>
                </div>
                <div className="categories">
                    {Navbar?.categories?.map((c: NavbarCategories) => (
                        <div key={c?.id} className='category-item'>
                            <div className="left">
                                <div className="icon-wrap">
                                    <img src={c?.categoryIcon} alt={c?.categoryName} />
                                </div>
                                <h2>{c?.categoryName}</h2>
                            </div>
                            <div className="right-icon">
                                <FaAnglesRight className='icon' />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero