import PropTypes from "prop-types";
import AppIcon from "../icons";

export const Language = ({ primaryLanguage, secondaryLanguage, currentLanguage, applyPickedLanguage }) => {
    return (
        <div className="col-md-12 mx-auto text-center language">
            <button
                type="button"
                onClick={() => applyPickedLanguage(primaryLanguage)}
                aria-label="Switch language to English"
                aria-pressed={currentLanguage === primaryLanguage}
                className={"language-icon-div" + (currentLanguage === primaryLanguage ? " language-icon-deselect" : "")}
            >
                <AppIcon
                    name="flagForFlagUnitedStates"
                    className="language-icon mr-5"
                    data-inline="false"
                    id="primary-lang-icon"
                />
            </button>

            <button
                type="button"
                onClick={() => applyPickedLanguage(secondaryLanguage)}
                aria-label="Switch language to Persian"
                aria-pressed={currentLanguage === secondaryLanguage}
                className={"language-icon-div" + (currentLanguage === secondaryLanguage ? " language-icon-deselect" : "")}
            >
                <AppIcon
                    name="flagForFlagUnitedIran"
                    className="language-icon"
                    data-inline="false"
                    id="secondary-lang-icon"
                />
            </button>
        </div>
    )
}

Language.propTypes = {
    primaryLanguage: PropTypes.string.isRequired,
    secondaryLanguage: PropTypes.string.isRequired,
    currentLanguage: PropTypes.string.isRequired,
    applyPickedLanguage: PropTypes.func.isRequired
};

export default Language;