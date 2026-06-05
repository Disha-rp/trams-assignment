import "./Hero.css";

import person1 from "../../assets/Person1.png";
import person2 from "../../assets/Person2.png";
import person3 from "../../assets/Person3.png";
import person4 from "../../assets/Person4.png";
import person5 from "../../assets/Person5.png";
import person6 from "../../assets/Person6.png";
import person7 from "../../assets/Person7.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>
          The <span className="highlight-yellow">thinkers</span> and
          <br />
          doers were changing
          <br />
          the <span className="highlight-green">status</span> Quo with
        </h1>

        <p>
          We are a team of strategists, designers communicators,
          researchers. Together, we believe that progress only happens
          when you refuse to play things safe.
        </p>

        <div className="hero-curve" aria-hidden="true" />

        <div className="team-images">
          <img className="avatar avatar-1" src={person1} alt="Team member" />
          <img className="avatar avatar-2" src={person2} alt="Team member" />
          <img className="avatar avatar-3" src={person3} alt="Team member" />
          <img className="avatar avatar-4" src={person4} alt="Team member" />
          <img className="avatar avatar-5" src={person5} alt="Team member" />
          <img className="avatar avatar-6" src={person6} alt="Team member" />
          <img className="avatar avatar-7" src={person7} alt="Team member" />
        </div>
      </div>
    </section>
  );
}

export default Hero;