export default function About() {
  return (
    <section id="about" className="about section">

      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>About</h2>
        <p>
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="about-wrapper">

          {/* Image Gallery */}
          <div className="image-gallery" data-aos="zoom-in" data-aos-delay="200">

            <div className="gallery-grid">

              <div className="gallery-item main-image">
                <img
                  src="assets/img/about/about-14.webp"
                  alt="Professional team collaboration"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>

              <div className="gallery-item side-image">
                <img
                  src="assets/img/about/about-square-12.webp"
                  alt="Creative workspace environment"
                  className="img-fluid"
                  loading="lazy"
                />
              </div>

            </div>

            <div className="experience-badge">
              <div className="badge-inner">
                <span className="number">15+</span>
                <span className="label">Years Experience</span>
              </div>
            </div>

          </div>

          {/* Info Panel */}
          <div className="info-panel" data-aos="fade-up" data-aos-delay="300">

            <div className="panel-header">
              <span className="tagline">Who We Are</span>
              <h2>Crafting Digital Excellence Through Innovation</h2>
            </div>

            <p className="description">
              Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur,
              adipisci velit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium.
            </p>

            {/* Highlights */}
            <div className="highlights-row">

              <div className="highlight-box" data-aos="fade-up" data-aos-delay="350">
                <div className="icon-wrap">
                  <i className="bi bi-lightbulb"></i>
                </div>
                <div className="highlight-content">
                  <h4>Creative Strategy</h4>
                  <p>Quis autem vel eum iure reprehenderit qui in ea voluptate.</p>
                </div>
              </div>

              <div className="highlight-box" data-aos="fade-up" data-aos-delay="400">
                <div className="icon-wrap">
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <div className="highlight-content">
                  <h4>Growth Focused</h4>
                  <p>At vero eos et accusamus et iusto odio dignissimos ducimus.</p>
                </div>
              </div>

            </div>

            {/* Stats */}
            <div className="stats-row" data-aos="fade-up" data-aos-delay="450">

              <div className="stat-block">
                <h3>850+</h3>
                <span>Projects Delivered</span>
              </div>

              <div className="stat-block">
                <h3>98%</h3>
                <span>Client Satisfaction</span>
              </div>

              <div className="stat-block">
                <h3>45+</h3>
                <span>Team Members</span>
              </div>

            </div>

            <a href="#" className="cta-button">
              Learn More About Us <i className="bi bi-arrow-right"></i>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}