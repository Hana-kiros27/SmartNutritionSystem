import heroImg from "../../assets/img-1.webp";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section id="hero" className="hero section light-background">
        <div className="container">
          <div className="row">
            <div className="col-12" data-aos="fade-down">
              <div className="hero-header">
                <h1>
                  We Build <span className="highlight">Creative</span> Solutions
                  for Modern Brands
                </h1>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-4">
            {/* LEFT SIDE */}
            <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
              <div className="media-block">
                <img
                  src={heroImg}
                  alt="Creative Digital Solutions"
                  className="img-fluid"
                />
                <div className="overlay-content">
                  <div className="stats-item">
                    <span className="number">150+</span>
                    <span className="label">Projects Delivered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-5" data-aos="fade-up" data-aos-delay="200">
              <div className="info-block">
                <p className="lead-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </p>

                <ul className="feature-list">
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Brand Strategy &
                    Identity
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Web Design &
                    Development
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i> Digital Marketing
                    Solutions
                  </li>
                </ul>

                <div className="action-row">
                  <a href="#services" className="btn-get-started">
                    Discover Services
                  </a>
                  <a href="#contact" className="btn-contact">
                    <i className="bi bi-telephone"></i>
                    <span>Schedule a Call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section id="why-us" className="why-us section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Why Us</h2>
          <p>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-center mb-5">
            {/* LEFT */}
            <div className="col-lg-5" data-aos="fade-right" data-aos-delay="150">
              <div className="intro-content">
                <h3>Discover What Sets Us Apart</h3>
                <p className="intro-text">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur.
                </p>

                <div className="stats-row">
                  <div className="stat-item">
                    <span className="stat-value">98</span>
                    <span className="stat-unit">%</span>
                    <span className="stat-desc">Success Rate</span>
                  </div>

                  <div className="stat-item">
                    <span className="stat-value">150</span>
                    <span className="stat-unit">+</span>
                    <span className="stat-desc">Projects Delivered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT GRID */}
            <div className="col-lg-7" data-aos="fade-left" data-aos-delay="200">
              <div className="features-grid">

                <div className="grid-item">
                  <div className="grid-icon">
                    <i className="bi bi-lightbulb-fill"></i>
                  </div>
                  <div className="grid-content">
                    <h5>Innovative Solutions</h5>
                    <p>Lorem ipsum dolor sit amet consectetur.</p>
                  </div>
                </div>

                <div className="grid-item">
                  <div className="grid-icon">
                    <i className="bi bi-rocket-takeoff-fill"></i>
                  </div>
                  <div className="grid-content">
                    <h5>Rapid Deployment</h5>
                    <p>Ut enim ad minim veniam quis nostrud.</p>
                  </div>
                </div>

                <div className="grid-item">
                  <div className="grid-icon">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <div className="grid-content">
                    <h5>Secure & Reliable</h5>
                    <p>Excepteur sint occaecat cupidatat non proident.</p>
                  </div>
                </div>

                <div className="grid-item">
                  <div className="grid-icon">
                    <i className="bi bi-headset"></i>
                  </div>
                  <div className="grid-content">
                    <h5>Support</h5>
                    <p>Nemo enim ipsam voluptatem quia voluptas.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}