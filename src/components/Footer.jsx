import PropTypes from "prop-types";
import AppIcon from '../icons'

const Footer = ({ isRtl = false, copyrightDescription = "", sharedBasicInfo = { name: "", social: [], } }) => {

  const version = import.meta.env.VITE_APP_VERSION || "0.0.0";

  const networks = sharedBasicInfo?.social?.map((network) => {
    const isDirectAction = network.url?.startsWith("mailto:") || network.url?.startsWith("tel:");
    return (
      <span key={network.name} className="m-4" title={network.name}>
        <a
          href={network.url}
          aria-label={network.name}
          {...(isDirectAction ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        >
          <AppIcon name={network.class} />
        </a>
      </span>
    );
  });

  return (
    <footer>
      <div className="col-md-12">

        <div className="three-dots-loader">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="social-links">{networks}</div>

        <div className="copyright py-4 text-center" dir={isRtl ? "rtl" : "ltr"}>
          <div className="container">
            <small>
              {copyrightDescription}
            </small>
            <small className="footer-description">
              {`   [ Version: ${version} ]`}
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  sharedBasicInfo: PropTypes.shape({
    name: PropTypes.string,
    social: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        url: PropTypes.string,
        class: PropTypes.string,
      })
    ),

    isRtl: PropTypes.bool,

    copyrightDescription: PropTypes.string,
  }),
};

export default Footer;