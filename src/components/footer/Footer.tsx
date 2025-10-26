import React from "react";
import "../../styles/components/footer.scss";
import { Menu, useNavbar } from "../../hooks/useNavbar";
import { Link, useLocation } from "react-router-dom";
import useGetRequest from "../../api/customRequest";
import {
  SocialLinksInterface,
  SocialLinksResponse,
} from "../../api/types/socialLinks";

const Footer: React.FC = () => {
  const { innerData } = useGetRequest<SocialLinksResponse>(
    "social-links",
    "social_links_key"
  );
  const hasData =
    innerData && innerData?.data && innerData?.data?.length > 0
      ? innerData?.data
      : [];

  const location = useLocation();
  const { Navbar } = useNavbar();

  const showFooter =
    location.pathname !== "/daxil-ol" && location.pathname !== "/qeydiyyat";

  return (
    <footer
      className="footer-wrapper"
      style={{ display: !showFooter ? "none" : "flex" }}
    >
      <div className="footer">
        <div className="top-links">
          <div className="links">
            {Navbar?.menu?.map((m: Menu) => (
              <Link to={m?.to || ""} key={m?.id} className="link">
                {m?.title}
              </Link>
            ))}
          </div>
          <div className="socials">
            {hasData?.map((s: SocialLinksInterface) => (
              <Link
                target="_blank"
                to={s?.url || ""}
                key={s?.id}
                className="social-item"
              >
                <img src={s?.icon} alt={s?.title} title={s?.title} />
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-bottom-item">
            <p>Hüquqi ad:</p>
            <span>Rifah tədris mərkəzi</span>
          </div>
          <div className="footer-bottom-item">
            <p>Hüquqi ünvan:</p>
            <span>Bakı şəhəri Xəzər rayonu Rizvan Məmmədhüseynov ev 24</span>
          </div>
          <div className="footer-bottom-item">
            <p>Vöen:</p>
            <span>1807002112</span>
          </div>
        </div>
        <div className="bottom">
          <div className="title">
            <p>Site by 166 Tech</p>
            <img
              onClick={() => window.open("https://166tech.az/", "_blank")}
              src="/166tech.svg"
              alt="166Tech"
              title="166Tech"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
