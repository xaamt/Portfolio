import { useState } from "react";
import PropTypes from "prop-types";
import { Typewriter } from "react-simple-typewriter";
import Switch from "react-switch";
import iconLight from "../assets/logo/logo-icon-light.svg";
import iconDark from "../assets/logo/logo-icon-dark.svg";
import AppIcon from "../icons";

const Header = ({ sharedBasicInfo = {}, setTheme }) => {
  const [data, setData] = useState({ checked: false });

  const onThemeSwitchChange = (checked) => {
    setData({ checked });
    setTheme();
  };

  return (
    <header id="home" style={{ height: "calc(100vh - 140px)", display: "block" }}>
      <div className="row aligner" style={{ height: "100%" }}>
        <div className="col-md-12">
          <div>
            <img
              src={data.checked ? iconDark : iconLight}
              alt="Peyman.Pro logo"
              className="header-icon"
            />
            <br />
            <h1 className="mb-0" aria-label={sharedBasicInfo?.name || "Peyman.Pro"}>
              <Typewriter words={[sharedBasicInfo?.name || ""]} />
            </h1>
            <div className="title-container">
              <div className="title-styles">
                <Typewriter
                  words={sharedBasicInfo?.titles || []}
                  loop={50}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </div>
            </div>
            <Switch
              checked={data.checked}
              onChange={onThemeSwitchChange}
              offColor="#baaa80"
              onColor="#353535"
              className="react-switch mx-auto"
              width={90}
              height={40}
              aria-label="Toggle dark mode"
              uncheckedIcon={
                <AppIcon
                  name="moon-rising"
                  className="iconify header-switch-moon"
                  data-inline="false"
                />
              }
              checkedIcon={
                <AppIcon
                  name="sun-rising"
                  className="iconify header-switch-sun"
                  data-inline="false"
                />
              }
              id="icon-switch"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  sharedBasicInfo: PropTypes.shape({
    name: PropTypes.string,
    titles: PropTypes.arrayOf(PropTypes.string),
  }),
  setTheme: PropTypes.func.isRequired,
};

export default Header;