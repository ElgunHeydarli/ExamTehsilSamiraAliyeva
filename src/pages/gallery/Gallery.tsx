import React from 'react'
import "../../styles/page/gallery.scss"
import TitleComponent from '../../ui/TitleComponent'
import Videos from './uitils/Videos';
import Images from './uitils/Images';
import { Helmet } from 'react-helmet-async';

interface RightNav {
    id: number;
    title: string;
    renderedComponent: React.JSX.Element
}

const NavElement: RightNav[] = [
    {
        id: 1,
        renderedComponent: <Images />,
        title: "Fotolar"
    },
    {
        id: 2,
        renderedComponent: <Videos />,
        title: "Videolar"
    },
]



const Gallery: React.FC = () => {
    const [navEl, setNavEl] = React.useState<number>(1);

    const handleNavigate = (id: number) => {
        setNavEl(id);
    }

    // find and render component for gallery
    const findedComponent = NavElement?.find((n: RightNav) => {
        return navEl === n?.id;
    })?.renderedComponent;

    return (
        <main className='gallery-page-wrapper'>
            <Helmet>
                <title>Qalereya</title>
            </Helmet>
            <div className="gallery-page">
                <div className="top-title-component">
                    <TitleComponent title='Qalereya' />
                    <div className="right-content">
                        {NavElement?.map((nav: RightNav) => (
                            <div
                                onClick={() => handleNavigate(nav?.id)}
                                key={nav?.id}
                                className={`right-nav-item ${navEl === nav?.id ? "active" : ""}`}
                            >
                                <p>{nav?.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="container-for-grid">
                    {findedComponent}
                </div>
            </div>
        </main>
    )
}

export default Gallery