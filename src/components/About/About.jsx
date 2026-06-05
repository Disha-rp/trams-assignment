import "./About.css";

import about1 from "../../assets/about1.png";
import about2 from "../../assets/about2.png";

function About() {
  return (
    <section className="about">

      <div className="about-row">
        <div className="about-text">
          <h2>Tomorrow should be better than today</h2>
          <p>
            We are a team of strategists, designers communicators,
            researchers. Together, we believe that progress only
            happens when you refuse to play things safe.
          </p>
          <a href="/">Read more</a>
        </div>

        <div className="about-image">
          <img src={about1} alt="meeting" />
        </div>
      </div>

      <div className="about-row reverse">
        <div className="about-image">
          <img src={about2} alt="team work" />
        </div>

        <div className="about-text">
          <h2>See how we can help you progress</h2>
          <p>
            We add a layer of fearless insights and action that allows
            change makers to accelerate their progress in areas such as
            brand, design, digital, comms and social research.
          </p>
          <a href="/">Read more</a>
        </div>
      </div>

    </section>
  );
}

export default About;