import useGetRequest from "../../api/customRequest";
import { BaseInterface } from "../../api/types/global";

export interface SiteSettings extends BaseInterface {
    header_logo: string;
    footer_logo: string;
    favicon: string;
    service_whatsapp_number: string;
    header_site_icon1: string;
    header_site_icon2: string;
    header_site_icon3: string;
    header_site_url1: string;
    header_site_url2: string;
    header_site_url3: string;
}

export const useSiteSettings = () => {

    const { innerData: SiteSettingsData, dataLoading: SiteSettingsLoading } = useGetRequest<{ data: SiteSettings }>('site-settings', 'site_settings');

    return { SiteSettingsData, SiteSettingsLoading }
}