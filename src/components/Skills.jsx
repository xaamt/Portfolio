import PropTypes from "prop-types";

import AppIcon from '../icons'

export const Skills = ({ sectionName = "", sharedSkills = [] }) => {
  const skillList = sharedSkills?.map(function (skill, i) {
    const content = (
      <div className="text-center skills-tile" title={skill.description}>
        <AppIcon name={skill.class} className="skill-icon" />
        <p className="text-center skill-name">
          {skill.name}
        </p>
      </div>
    );

    return (
      <li className="list-inline-item mx-3" key={i}>
        {skill.url ? (
          <a
            href={skill.url}
            target="_blank"
            rel="noopener noreferrer"
            className="skills-tile-link"
            aria-label={skill.name}
          >
            {content}
          </a>
        ) : (
          content
        )}
      </li>
    );
  });

  return (
    <section id="skills">

      <div className="col-md-12">
        <div className="col-md-12">
          <h2 className="section-title">
            <span className="text-white">{sectionName}</span>
          </h2>

        </div>
        <div className="col-md-12 text-center">
          <ul className="list-inline mx-auto skill-icon">{skillList}</ul>
        </div>
      </div>
    </section>
  );
}

Skills.propTypes = {
  sectionName: PropTypes.string,

  sharedSkills: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      class: PropTypes.string.isRequired,
      description: PropTypes.string,
      url: PropTypes.string,
    })
  ),
};

export default Skills;