import "./Testimonials.css";
import person1 from "../../assets/Person1.png";
import person2 from "../../assets/Person2.png";
import person3 from "../../assets/Person3.png";
import person4 from "../../assets/Person4.png";
import person5 from "../../assets/Person5.png";
import person6 from "../../assets/Person6.png";
import person7 from "../../assets/Person7.png";

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonial-inner">
        <h2>What our customer says About Us</h2>

        <div className="testimonial-panel">
          <div className="testimonial-card">
            <p>
              Elementum delivered the site within the timeline as they
              requested. In the end, the client found a 50% increase in
              traffic with days since its launch.
            </p>
          </div>

          <div className="testimonial-avatars">
            <img className="testimonial-avatar avatar-1" src={person1} alt="Customer 1" />
            <img className="testimonial-avatar avatar-2" src={person2} alt="Customer 2" />
            <img className="testimonial-avatar avatar-3" src={person3} alt="Customer 3" />
            <img className="testimonial-avatar avatar-4" src={person4} alt="Customer 4" />
            <img className="testimonial-avatar avatar-5" src={person5} alt="Customer 5" />
            <img className="testimonial-avatar avatar-6" src={person6} alt="Customer 6" />
            <img className="testimonial-avatar avatar-7" src={person7} alt="Customer 7" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;