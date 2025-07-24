import React from 'react'
import { Link } from 'react-router-dom'
import { NavbarFlags, useNavbar } from '../../../hooks/useNavbar'
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedLanguage } from '../../../store/languageSlice';
import { useAuth } from '../../../hooks/useAuth';
import { useTranslate } from '../../../hooks/useTranslationContext';

const Right: React.FC = () => {
    const { t } = useTranslate();
    const { isAuth, user } = useAuth();
    // const match1 = useMatch("/imtahanlar/kateqoriyalar/:lang/:slug/teste-basla/:testSlug/suallar");
    // const match2 = useMatch("/imtahanlar/kateqoriyalar/:lang/:slug/teste-basla/:testSlug");

    // const matchedRoute = match1 || match2;

    const { NavbarFlags } = useNavbar();

    const dispatch = useDispatch();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    React.useEffect(() => {
        const savedLang = localStorage.getItem("language");
        if (savedLang && savedLang !== lang) {
            dispatch(setSelectedLanguage(savedLang));
        }
    }, [dispatch]);

    return (
        <section className='right-section'>
            <div className="flags-contain">
                {NavbarFlags?.map((f: NavbarFlags) => (
                    <div key={f?.id} className="flag-container">
                        <img src={f?.flag} alt={f?.title} key={f?.id} />
                    </div>
                ))}
            </div>

            {/* {!matchedRoute && (
                <select
                    value={lang}
                    className='language-select'
                    onChange={(e: ChangeEvent<HTMLSelectElement>) => dispatch(setSelectedLanguage(e.target.value))}
                >
                    <option value="az">Az</option>
                    <option value="en">En</option>
                    <option value="ru">Ru</option>
                </select>
            )} */}
            <Link to='/kabinet/melumatlarim' className="profile-button">
                <div className="profile-icon">
                    <img style={{ transform: "scale(0.8)" }} src="/profile.svg" alt="" />
                </div>
                <h3>
                    {isAuth ? user?.name : t("sexsi_kabinet")}
                </h3>
            </Link>
        </section>
    )
}

export default Right