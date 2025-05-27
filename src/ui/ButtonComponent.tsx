import React from 'react'
import { Link } from 'react-router-dom';

type Props = {
    style?: React.CSSProperties;
    isButton?: boolean;
    buttonType?: "button" | "submit" | "reset";
    href?: string;
    title: string;
    disabled?: boolean;
    icon?: string;
    pStyle?: React.CSSProperties;
    class_name?: string;
    target?: React.HTMLAttributeAnchorTarget | undefined;
    onClickFunc?: (params?: any) => void;
}

const ButtonComponent: React.FC<Props> = ({
    style,
    isButton = false,
    href,
    title,
    icon,
    pStyle,
    class_name,
    target,
    onClickFunc,
    buttonType,
    disabled = false,
}) => {
    return (
        isButton ? (
            <button
                disabled={disabled}
                onClick={onClickFunc && onClickFunc}
                className={`button-component-ui ${class_name ? class_name : ""}`}
                style={style}
                type={buttonType || "button"}
            >
                <p style={pStyle}>{title}</p>
                {icon && <img src={icon} />}
            </button>
        ) : (
            <Link
                target={target}
                className={`button-component-ui ${class_name ? class_name : ""}`}
                style={style}
                to={href ? href : ""}
            >
                <p style={pStyle}>{title}</p>
                {icon && <img src={icon} />}
            </Link>
        )
    )
}

export default ButtonComponent