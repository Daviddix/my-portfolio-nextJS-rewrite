import Header from "../Header/Header";
import "./Hero.css";
import resumeIcon from "./assets/resume-icon.svg";

import Image from "next/image";

function Hero() {


  return (
    <section id="home" className="hero-section">
      <div className="inner-wrapper">
        <Header />

        <div className="hero-text-container">
          <h1>
            Fullstack Web Developer &{" "}
            <span className="italic">User Interface Designer</span>
          </h1>

          <p>
            Hey there! I am Emmanuel Nsikan-David, a fullstack developer with a
            focus on frontend development. I design and build web applications
            that not only look good but are easy to use
          </p>

          <a
            href="/assets/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="primary-btn">
              <Image src={resumeIcon} alt="resume-icon" />
              Resume
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
