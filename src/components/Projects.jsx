import PropTypes from "prop-types";
import { useState, useRef } from "react";
import ProjectDetailsModal from "./ProjectDetailsModal";

const Projects = ({ sectionName = "", isRtl = false, resumeProjects }) => {
  const [deps, setDeps] = useState({});
  const [detailsModalShow, setDetailsModalShow] = useState(false);

  const scrollRef = useRef(null);

  const detailsModalOpen = (data) => {
    setDeps(data);
    setDetailsModalShow(true);
  };

  const detailsModalClose = () => {
    setDetailsModalShow(false);
  };

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const item = container.querySelector(".project-scroll-item");

    if (!item) return;

    const gap = 20;
    const scrollAmount = item.offsetWidth + gap;

    container.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  if (!resumeProjects) {
    return null;
  }

  const projects = resumeProjects.map((project) => (
    <div
      className="project-scroll-item"
      key={project.title}
      role="button"
      tabIndex={0}
      onClick={() => detailsModalOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          detailsModalOpen(project);
        }
      }}
    >
      <div className="portfolio-item d-block">
        <div className="foto">
          <div>
            <img
              src={project.images[0]}
              alt={project.title}
              height="230"
              loading="lazy"
            />
            <span className="project-date" dir={isRtl ? "rtl" : "ltr"}>{project.startDate}</span>
            <br />
            <p className="project-title-settings mt-3">
              {project.title}
            </p>
          </div>
        </div>
      </div>
    </div>
  ));

  return (
    <section id="portfolio">
      <div className="col-md-12">
        <h2 className="section-title" style={{ color: "black" }}>
          <span>{sectionName}</span>
        </h2>

        <div className="projects-slider">
          <button type="button" className="projects-slider-arrow" onClick={() => scroll("prev")} aria-label="Previous projects">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21L10 12L17 3" />
            </svg>
          </button>

          <div className="projects-scroll-container" ref={scrollRef}>
            {projects}
          </div>

          <button type="button" className="projects-slider-arrow" onClick={() => scroll("next")} aria-label="Next projects">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 21L14 12L7 3" />
            </svg>
          </button>
        </div>

        <ProjectDetailsModal
          isRtl={isRtl}
          show={detailsModalShow}
          onHide={detailsModalClose}
          data={deps}
          animation={true}
        />
      </div>
    </section>
  );
};

Projects.propTypes = {
  sectionName: PropTypes.string,

  isRtl: PropTypes.bool,

  resumeProjects: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      images: PropTypes.arrayOf(PropTypes.string).isRequired,
      startDate: PropTypes.string,
    })
  )
};

export default Projects;