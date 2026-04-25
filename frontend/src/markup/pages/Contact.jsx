export default function Contact() {
  return (
    <section id="contact" className="contact section">

      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Contact</h2>
        <p>
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-5">

          {/* LEFT SIDE */}
          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="150">

            <div className="main-contact-wrapper">

              {/* Info Boxes */}
              <div className="row gy-4">

                <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
                  <div className="info-box">
                    <div className="icon-wrap">
                      <i className="bi bi-envelope-heart"></i>
                    </div>
                    <h5>Drop Us a Line</h5>
                    <p>support@example.com</p>
                    <span className="availability">Quick replies within 3 hours</span>
                  </div>
                </div>

                <div className="col-md-4" data-aos="zoom-in" data-aos-delay="250">
                  <div className="info-box">
                    <div className="icon-wrap">
                      <i className="bi bi-phone-vibrate"></i>
                    </div>
                    <h5>Give Us a Ring</h5>
                    <p>+1 (555) 234-8901</p>
                    <span className="availability">Mon-Fri 8AM - 7PM CST</span>
                  </div>
                </div>

                <div className="col-md-4" data-aos="zoom-in" data-aos-delay="300">
                  <div className="info-box">
                    <div className="icon-wrap">
                      <i className="bi bi-pin-map"></i>
                    </div>
                    <h5>Stop By</h5>
                    <p>1523 Oak Avenue, Chicago, IL 60614</p>
                    <span className="availability">Walk-ins welcome</span>
                  </div>
                </div>

              </div>

              {/* FORM */}
              <div className="form-section" data-aos="fade-up" data-aos-delay="350">

                <div className="form-intro">
                  <h3>Share Your Vision With Us</h3>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere.
                  </p>
                </div>

                <form action="forms/contact.php" method="post" className="php-email-form">

                  <div className="row gy-3">

                    <div className="col-md-4">
                      <div className="input-group-custom">
                        <i className="bi bi-person"></i>
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          placeholder="Full Name"
                          required
                          autoComplete="name"
                        />
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="input-group-custom">
                        <i className="bi bi-envelope"></i>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          placeholder="Email Address"
                          required
                          autoComplete="email"
                        />
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="input-group-custom">
                        <i className="bi bi-tag"></i>
                        <input
                          type="text"
                          name="subject"
                          className="form-control"
                          placeholder="Subject"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="input-group-custom textarea-group">
                        <i className="bi bi-chat-text"></i>
                        <textarea
                          name="message"
                          className="form-control"
                          rows="5"
                          placeholder="Describe your project or inquiry in detail..."
                          required
                        ></textarea>
                      </div>
                    </div>

                  </div>

                  <div className="form-footer">

                    <div className="form-messages">
                      <div className="loading">Loading</div>
                      <div className="error-message"></div>
                      <div className="sent-message">Your message has been sent. Thank you!</div>
                    </div>

                    <button type="submit" className="btn-submit">
                      <i className="bi bi-rocket-takeoff"></i>
                      <span>Launch Message</span>
                    </button>

                  </div>

                </form>

              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-4" data-aos="fade-left" data-aos-delay="200">

            <div className="sidebar-panel">

              <div className="panel-header">
                <div className="header-badge">
                  <i className="bi bi-lightning-charge-fill"></i>
                </div>
                <h4>Why Partner With Us?</h4>
              </div>

              {/* METRICS */}
              <div className="metrics-grid">

                <div className="metric-item" data-aos="fade-up" data-aos-delay="250">
                  <div className="metric-value">12h</div>
                  <div className="metric-desc">Response Time</div>
                </div>

                <div className="metric-item" data-aos="fade-up" data-aos-delay="300">
                  <div className="metric-value">97%</div>
                  <div className="metric-desc">Happy Clients</div>
                </div>

                <div className="metric-item" data-aos="fade-up" data-aos-delay="350">
                  <div className="metric-value">280+</div>
                  <div className="metric-desc">Completed Works</div>
                </div>

                <div className="metric-item" data-aos="fade-up" data-aos-delay="400">
                  <div className="metric-value">15+</div>
                  <div className="metric-desc">Years Experience</div>
                </div>

              </div>

              {/* TESTIMONIAL */}
              <div className="testimonial-mini" data-aos="fade-up" data-aos-delay="450">

                <div className="quote-icon">
                  <i className="bi bi-quote"></i>
                </div>

                <p>
                  Curabitur aliquet quam id dui posuere blandit. Vivamus magna justo,
                  lacinia eget consectetur sed.
                </p>

                <div className="client-info">
                  <img
                    src="assets/img/person/person-f-7.webp"
                    alt="Client"
                    className="client-avatar"
                  />

                  <div className="client-details">
                    <span className="client-name">Amanda Richardson</span>
                    <span className="client-role">Creative Director</span>
                  </div>
                </div>

              </div>

              {/* SOCIAL */}
              <div className="social-bar" data-aos="fade-up" data-aos-delay="500">

                <span className="social-label">Follow Our Journey</span>

                <div className="social-icons">
                  <a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
                  <a href="#" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                  <a href="#" aria-label="Dribbble"><i className="bi bi-dribbble"></i></a>
                  <a href="#" aria-label="Behance"><i className="bi bi-behance"></i></a>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}