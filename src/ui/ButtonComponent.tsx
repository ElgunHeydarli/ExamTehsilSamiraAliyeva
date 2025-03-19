import React from 'react'
import { Link } from 'react-router-dom';

type Props = {
    style?: React.CSSProperties;
    isButton?: boolean;
    href?: string;
    title: string;
    icon?: string;
    pStyle?: React.CSSProperties;
    class_name?: string;
}

const ButtonComponent: React.FC<Props> = ({ style, isButton = false, href, title, icon, pStyle, class_name }) => {
    return (
        isButton ? (
            <button className={`button-component-ui ${class_name ? class_name : ""}`} style={style} type='button'>
                <p style={pStyle}>{title}</p>
                {icon && <img src={icon} />}
            </button>
        ) : (
            <Link className={`button-component-ui ${class_name ? class_name : ""}`} style={style} to={href ? href : ""}>
                <p style={pStyle}>{title}</p>
                {icon && <img src={icon} />}
            </Link>
        )
    )
}

export default ButtonComponent