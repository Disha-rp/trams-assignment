import "./Services.css";

function Services() {
  const services = [
    {
      subtitle: "Office of multiple interest content",
      title: "Collaborative & partnership",
    },
    {
      subtitle: "The hanger US Air force digital experimental",
      title: "We talk about our weight",
    },
    {
      subtitle: "Delta faucet content, social, digital",
      title: "Piloting digital confidence",
    },
  ];

  return (
    <section className="services">
      <h2 className="services-heading">
        What we can offer you!
      </h2>

      {services.map((service, index) => (
        <div key={index} className="service-row">
          <div className="service-subtitle">
            {service.subtitle}
          </div>

          <div className="service-title">
            {service.title}
          </div>

          <div className="service-arrow">
            →
          </div>
        </div>
      ))}
    </section>
  );
}

export default Services;