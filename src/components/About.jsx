import PropTypes from "prop-types";
import AppIcon from '../icons'
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";


const About = ({ sectionName = "", isRtl = false, resumeBasicInfo = {}, resumeAdvanceInfo = {} }) => {

  const basicInfoTitle = (resumeBasicInfo && resumeBasicInfo.header) || "Hello";
  const basicInfoDescription = (resumeBasicInfo && resumeBasicInfo.description) || "No description available.";
  const basicInfoPic = resumeBasicInfo && resumeBasicInfo.image ? `images/${resumeBasicInfo.image}` : "images/profile.png";
  const advanceInfoTitle = (resumeAdvanceInfo && resumeAdvanceInfo.header) || "Hello";
  const advanceInfoDescription = (resumeAdvanceInfo && resumeAdvanceInfo.description) || "No description available.";
  const advanceInfoPic = resumeAdvanceInfo && resumeAdvanceInfo.image ? `images/${resumeAdvanceInfo.image}` : "images/profile.png";

  return (
    <section id="about">

      {/* Basic Info */}
      <div className="col-md-12">
        <h2>
        </h2>
        <div className="row center mx-auto mb-5">
          <div className="col-md-4 mb-5 center">
            <div className="polaroid">
              <span>
                <img height="250px" src={basicInfoPic} alt="Peyman - Full-Stack Software Engineer" loading="lazy" />
                <AppIcon name="dotnetIcon" className="about-icon" />
                <AppIcon name="sqlIcon" className="about-icon" />
                <AppIcon name="reactIcon" className="about-icon" />
                {resumeBasicInfo.url && <div className="about-download-resume" dir={isRtl ? "rtl" : "ltr"}>
                  <a href={resumeBasicInfo.url} target="_blank" rel="noopener noreferrer" title="Download PDF file of my resume">
                    <AppIcon name="downloading-loop" className="mr-2 ml-2" />{resumeBasicInfo.downloadTitle}
                  </a>
                </div>}
              </span>

            </div>
          </div>

          <div className="col-md-8 center">
            <div className="col-md-11">
              <div className="card">
                <div className="card-header">
                  <AppIcon name="redCircle" data-inline="false" />{" "} &nbsp;{" "}
                  <AppIcon name="yellowCircle" data-inline="false" />{" "} &nbsp;{" "}
                  <AppIcon name="greenCircle" data-inline="false" />
                </div>
                <div
                  className="card-body text-justify ml-3 mr-3"
                  dir={isRtl ? "rtl" : "ltr"}
                  style={{ height: "auto", fontSize: "132%", lineHeight: "200%", }}>
                  <br />
                  <span className="wave">{basicInfoTitle}</span>
                  <br />
                  <ReactMarkdown remarkPlugins={[remarkBreaks]}>
                    {basicInfoDescription}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advance Info */}
      <div className="col-md-12">
        <div className="row center mx-auto mb-5">
          <div className="col-md-6 center">
            <div className="col-md-11">
              <div className="card">
                <div className="card-header">
                  <AppIcon name="redCircle" data-inline="false" />{" "} &nbsp;{" "}
                  <AppIcon name="yellowCircle" data-inline="false" />{" "} &nbsp;{" "}
                  <AppIcon name="greenCircle" data-inline="false" />
                </div>
                <div
                  className="card-body text-justify ml-3 mr-3"
                  dir={isRtl ? "rtl" : "ltr"}
                  style={{ height: "auto", fontSize: "132%", lineHeight: "200%", }}>
                  <br />
                  <span className="wave">{advanceInfoTitle}</span>
                  <br />
                  <ReactMarkdown remarkPlugins={[remarkBreaks]}>
                    {advanceInfoDescription}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </div>


          <div className="col-md-6 mb-5 center">
            <div className="polaroid">
              <span className="pb-5">
                <img height="200px" src={advanceInfoPic} alt="XAMT.Pro personal brand logo" loading="lazy" />

                <a href="https://www.behance.net/xamt" title="View Behance Profile" aria-label="View Behance Profile" target="_blank" rel="noopener noreferrer">
                  <AppIcon name="behance" className="about-icon-small about-icon-link" />
                </a>

                <a href="https://www.linkedin.com/company/xamt-professionals" title="View Linkedin Company Profile" aria-label="View LinkedIn Company Profile" target="_blank" rel="noopener noreferrer">
                  <AppIcon name="linkedin" className="about-icon-small about-icon-link" />
                </a>

                <a href="https://www.instagram.com/xamt.pro/" title="View Instagram Profile" aria-label="View Instagram Profile" target="_blank" rel="noopener noreferrer">
                  <AppIcon name="instagram" className="about-icon-small about-icon-link" style={{ color: "red" }} />
                </a>

                <a href="https://x.com/xamt_pro" title="View Twitter Profile" aria-label="View X (Twitter) Profile" target="_blank" rel="noopener noreferrer">
                  <AppIcon name="twitter" className="about-icon-small about-icon-link" />
                </a>

                <a href="https://www.facebook.com/xamt.pro" title="View Facebook Profile" aria-label="View Facebook Profile" target="_blank" rel="noopener noreferrer">
                  <AppIcon name="facebook" className="about-icon-small about-icon-link" />
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

About.propTypes = {
  sectionName: PropTypes.string,

  isRtl: PropTypes.bool,

  resumeBasicInfo: PropTypes.shape({
    header: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string,
    downloadTitle: PropTypes.string,
    url: PropTypes.string,
  }),
  resumeAdvanceInfo: PropTypes.shape({
    header: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string
  }),
};

export default About;