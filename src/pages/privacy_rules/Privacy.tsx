import React from 'react'
import "../../styles/components/privacy.scss"
import TitleComponent from '../../ui/TitleComponent'
import useGetRequest from '../../api/customRequest';
import { PrivacyResponseInterface } from '../../api/types/privacy';
import Loader from '../../ui/Loader';
import { Helmet } from 'react-helmet-async';

const Privacy: React.FC = () => {

    const {
        innerData,
        dataLoading
    } = useGetRequest<PrivacyResponseInterface>('terms-and-conditions', 'terms_and_conditions_key');

    const hasPrivacy = innerData && innerData?.data ? innerData?.data : null;

    if (dataLoading) return <Loader />

    return (
        <main className='privacy-container-wrapper'>
            <Helmet>
                <title>{innerData?.data?.title}</title>
                <meta name='description' content={innerData?.data?.seo_description ?? ""} />
            </Helmet>
            {hasPrivacy ? (
                <div className="privacy">
                    <TitleComponent
                        title={hasPrivacy?.title}
                        customStyle={{ width: "100%", textAlign: "start" }}
                    />
                    <div
                        className="description-content"
                        dangerouslySetInnerHTML={{ __html: hasPrivacy?.description || "" }}
                    />
                </div>
            ) : null}
        </main>
    )
}

export default Privacy