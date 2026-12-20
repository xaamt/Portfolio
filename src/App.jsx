import { useState, useEffect } from "react";

import Header from "./components/Header";
import Language from './components/Language'
import Footer from "./components/Footer";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import LinkedInCorner from "./components/LinkedinCorner";
import showConsoleMessage from './utils/consoleMessage';

import "./App.scss";

/* Data Jsons */
import sharedLanguageData from "./data/shared_data.json";
import primaryLanguageData from "./data/primaryLanguage.json";
import secondaryLanguageData from "./data/secondaryLanguage.json";

/* GLOBAL CONSTANTS */
const primaryLanguage = "en";
const secondaryLanguage = "fa";


const App = () => {
  const [currentLanguage, setCurrentLanguage] = useState(primaryLanguage);
  const [currentTheme, setCurrentTheme] = useState("light");

  const sharedData = sharedLanguageData;
  const resumeData = currentLanguage === primaryLanguage ? primaryLanguageData : secondaryLanguageData;
  const isRtl = currentLanguage === secondaryLanguage;

  const applyPickedLanguage = (language) => {
    setCurrentLanguage(language);
  };

  const setTheme = () => {
    setCurrentTheme((prevTheme) =>
      prevTheme === "dark" ? "light" : "dark"
    );
  };

  useEffect(() => {
    showConsoleMessage();
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  return (
    <>
      <LinkedInCorner />

      <div>
        <Header sharedBasicInfo={sharedData.basic_info} setTheme={setTheme} />

        <Language primaryLanguage={primaryLanguage} secondaryLanguage={secondaryLanguage} currentLanguage={currentLanguage} applyPickedLanguage={applyPickedLanguage} />

        <main>
          <About sectionName={resumeData.section_name.about} isRtl={isRtl} resumeBasicInfo={resumeData.basic_info} resumeAdvanceInfo={resumeData.advance_info} />

          <Projects sectionName={resumeData.section_name.projects} isRtl={isRtl} resumeProjects={resumeData.projects} />

          <Skills sectionName={resumeData.section_name.skills} sharedSkills={sharedData.skills} />

          <Experience sectionName={resumeData.section_name.experience} isRtl={isRtl} resumeExperience={resumeData.experience} />
        </main>

        <Footer sharedBasicInfo={sharedData.basic_info} isRtl={isRtl} copyrightDescription={resumeData.copyright_description} />
      </div>
    </>
  );
};

export default App;