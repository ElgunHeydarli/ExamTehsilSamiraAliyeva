import React from 'react'
import { Link } from 'react-router-dom';
import useGetRequest from '../../../api/customRequest';
import { SocialLinksInterface, SocialLinksResponse } from '../../../api/types/socialLinks';

const SocialHeader: React.FC = () => {

    const { cachedData } = useGetRequest<SocialLinksResponse>('social-links', 'social_links_key');
    const hasData = cachedData && cachedData?.data && cachedData?.data?.length > 0 ? cachedData?.data : [];

    return (
        <div className='social-header'>
            {hasData?.map((s: SocialLinksInterface) => (
                <Link target='_blank' className='icon-social' to={s?.url || ""} key={s?.id}>
                    <img src={s?.icon} alt={s?.title} title={s?.title} />
                </Link>
            ))}
        </div>
    )
}

export default SocialHeader