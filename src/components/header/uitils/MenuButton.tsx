import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setToggle } from '../../../store/headerMenuSlice';

type Props = {
    buttonRef: React.RefObject<HTMLDivElement | null>;
}

const MenuButton: React.FC<Props> = ({ buttonRef }) => {

    const dispatch = useDispatch();
    const toggle = useSelector((state: any) => state.headerToggle.toggle);

    return (
        <div ref={buttonRef} className='menu-button' onClick={() => dispatch(setToggle())}>
            <div className={`menu-icon-custom ${toggle ? "active" : ""}`}>
                <div className="wrap">
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                </div>
            </div>
            <p className='menu-title' style={{ color: toggle ? "#407df2" : "" }}>Menu</p>
        </div>
    )
}

export default MenuButton