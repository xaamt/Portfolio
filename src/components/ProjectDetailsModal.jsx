import PropTypes from "prop-types";

import { Modal } from "react-bootstrap";
import ExpandableMarkdown from "./ExpandableMarkdown";
import AwesomeSlider from '@rcaferati/react-awesome-slider';
import AppIcon from '../icons'

import '@rcaferati/react-awesome-slider/styles.css';
import '@rcaferati/react-awesome-slider/custom-animations/open-animation.css';

const ProjectDetailsModal = ({ data, isRtl = false, onHide, ...modalProps }) => {
  const technologies = data?.technologies || [];
  const images = data?.images || [];

  const { title, description, url } = data || {};

  const tech = technologies.map((icons, i) => (
    <li className="list-inline-item mx-3" key={i}>
      <div className="text-center">
        <AppIcon name={icons.class} style={{ fontSize: "300%" }} />
        <p className="text-center pt-1" style={{ fontSize: "80%" }}>
          {icons.name}
        </p>
      </div>
    </li>
  ));

  const img = images.map((elem, i) => (
    <div key={i} data-src={elem} />
  ));

  return (
    <Modal {...modalProps} show={modalProps.show} onHide={onHide} centered size="lg" aria-labelledby="contained-modal-title-vcenter" className="modal-inside">
      <button type="button" onClick={onHide} className="modal-close" aria-label="Close project details">
        <AppIcon name="times-plain" className="close-icon" />
      </button>

      <div className="col-md-12">
        <div className="col-md-10 mx-auto" style={{ paddingBottom: "50px" }}>
          <div className="slider-tab">
            <AppIcon name="redCircle" className="slider-iconfiy" data-inline="false" style={{ marginLeft: "5px" }} />{" "} &nbsp;{" "}
            <AppIcon name="yellowCircle" className="slider-iconfiy" data-inline="false" />{" "} &nbsp;{" "}
            <AppIcon name="greenCircle" className="slider-iconfiy" data-inline="false" />
          </div>
          <AwesomeSlider animation="openAnimation" className={"slider-image " + (img.length > 20 ? "compact-bullets" : "")}
          >{img}
          </AwesomeSlider>

        </div>

        <div className={"col-md-10 mx-auto " + (isRtl ? "rtl" : "ltr")} dir={isRtl ? "rtl" : "ltr"}>
          <h3 id="contained-modal-title-vcenter">
            {title}
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" className="link-href" aria-label={`Visit ${title} website`}>
                <AppIcon name="externalLink" style={{ marginLeft: "10px" }} />
              </a>
            )}
          </h3>

          <ExpandableMarkdown key={title} content={description} isRtl={isRtl} maxLength={1000} />

          <div className="col-md-12 text-center">
            <hr />
            <ul className="list-inline mx-auto">{tech}</ul>
          </div>
        </div>
      </div>
    </Modal>
  );
};

ProjectDetailsModal.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    url: PropTypes.string,
    technologies: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        class: PropTypes.string.isRequired
      })
    ),
    images: PropTypes.arrayOf(PropTypes.string)
  }).isRequired,

  isRtl: PropTypes.bool,

  onHide: PropTypes.func.isRequired,

  show: PropTypes.bool
};

export default ProjectDetailsModal;