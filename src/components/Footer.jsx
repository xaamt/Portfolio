import PropTypes from "prop-types";
import AppIcon from '../icons'

const Footer = ({ sharedBasicInfo = { name: "", social: [], } }) => {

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

        <div className="copyright py-4 text-center">
          <div className="container">
            <small>
              Copyright © 2006 - 2026 {"  "}
              {sharedBasicInfo ? sharedBasicInfo.name : "???"}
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
  }),
};

export default Footer;