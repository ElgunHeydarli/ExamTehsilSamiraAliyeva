import React, { useRef, useEffect } from 'react';

interface Props {
    customClass?: string;
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const ModalComponent: React.FC<Props> = ({ customClass, isOpen, onClose, children }) => {
    const divRef = useRef<HTMLDivElement | null>(null);

    const outsideClick = (e: MouseEvent) => {
        if (divRef && divRef.current && !divRef.current.contains(e.target as Node)) {
            onClose();
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", outsideClick);
        } else {
            document.removeEventListener("mousedown", outsideClick);
        }

        return () => document.removeEventListener("mousedown", outsideClick);
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className={`modal-overlay ${customClass ? customClass : ""}`}>
            <div ref={divRef} className={`modal ${customClass ? customClass : ""}`}>
                {children}
            </div>
        </div>
    );
};

export default ModalComponent;
