import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import Badge from "react-bootstrap/Badge";
import PropTypes from "prop-types";
import ExpandableMarkdown from "./ExpandableMarkdown";
import AppIcon from '../icons'

import "react-vertical-timeline-component/style.min.css";

const Experience = ({ sectionName = "", isRtl = false, resumeExperience = [] }) => {

  const work = (resumeExperience || []).map((workItem, i) => {
    const technologies = workItem.technologies || [];
    const mainTechnologies = workItem.mainTech || [];
    const tech = mainTechnologies.map((technology, idx) => (
      <Badge pill className="main-badge mr-2 mb-2" key={idx}>
        {technology}
      </Badge>
    ));

    const tags = technologies.map((technology, idx) => (
      <Badge pill className="experience-badge mr-2 mb-2" key={idx}>
        {technology}
      </Badge>
    ));

    return (
      <VerticalTimelineElement
        className="vertical-timeline-element--work"
        date={workItem.years}
        iconStyle={{
          background: "#AE944F",
          color: "#fff",
          textAlign: "center",
        }}
        icon={<AppIcon name={workItem.icon} className="experience-icon" />}
        key={i}
      >
        <div className={(isRtl ? "rtl" : "ltr")} dir={isRtl ? "rtl" : "ltr"}>
          <div className="vertical-timeline-element-tech">{tech}</div>
          <h3 className="vertical-timeline-element-title">{workItem.title}</h3>
          <h4 className="vertical-timeline-element-subtitle">{workItem.company}
            {workItem.url && (
              <a
                href={workItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-href"
                aria-label={`Visit ${workItem.company} website`}
              >
                <AppIcon name="externalLink" style={{ marginLeft: "10px" }} />
              </a>
            )}
          </h4>
          <span className="experience-description">{workItem.description}</span>
          <ExpandableMarkdown
            content={workItem.highlights}
            maxLength={120}
            isRtl={isRtl}
          />
          <div className="experience-tags">{tags}</div>
        </div>
      </VerticalTimelineElement>
    );
  });

  return (
    <section id="resume" className="pb-5">
      <div className="col-md-12 mx-auto">
        <div className="col-md-12">
          <h2 className="section-title" style={{ color: "black" }}>
            <span className="text-black" style={{ textAlign: "center" }}>
              {sectionName}
            </span>
          </h2>
        </div>
      </div>
      <div className="col-md-8 mx-auto">
        <VerticalTimeline>
          {work}
          <VerticalTimelineElement
            iconStyle={{
              background: "#AE944F",
              color: "#fff",
              textAlign: "center",
            }}
            icon={<AppIcon name={"hourglass-plain"} className="experience-icon" />}
          />
        </VerticalTimeline>
      </div>
    </section>
  );
};

Experience.propTypes = {
  sectionName: PropTypes.string,

  isRtl: PropTypes.bool,

  resumeExperience: PropTypes.arrayOf(
    PropTypes.shape({
      technologies: PropTypes.arrayOf(PropTypes.string),
      mainTech: PropTypes.arrayOf(PropTypes.string),
      years: PropTypes.string,
      title: PropTypes.string,
      company: PropTypes.string,
      url: PropTypes.string,
      description: PropTypes.string,
      highlights: PropTypes.string,
      icon: PropTypes.string,
    })
  ),
};

export default Experience;