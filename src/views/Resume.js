
import "../assets/css/resume.css";

const Resume = () => {
  return (
    <div className="resume-page">
      <div className="resume-container">

        {/* HEADER */}
        <header className="resume-header">
          <h1>MAZHAR ALI</h1>
          <h2>REACT FRONTEND DEVELOPER</h2>

          <p>Delhi NCR, India</p>

          <div className="contact-info">
            <p>
              <strong>Mobile:</strong>{" "}
              <a href="tel:+919643199638">+91-9643199638</a>
              {" | "}
              <a href="tel:+918181810302">+91-8181810302</a>
            </p>

            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:mazharaliwp@gmail.com">
                mazharaliwp@gmail.com
              </a>
            </p>

            <p>
              <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com/mazharwp"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/mazharwp
              </a>
            </p>

            <p>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/mazharaliwp"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/mazharaliwp
              </a>
            </p>
          </div>
        </header>

        {/* PROFESSIONAL SUMMARY */}
        <section className="resume-section">
          <h3>Professional Summary:</h3>

          <p>
            React Frontend Developer with 9+ years of overall web development
            experience, including 4+ years of React.js and Next.js frontend
            development and 5 years of PHP, WordPress and WooCommerce
            development. Experienced in building responsive, component-based
            web applications, reusable UI components, multi-page interfaces,
            dashboards, protected routes and API integrations. Skilled in
            React Hooks, React Router, Next.js App Router, REST APIs and
            headless WordPress. Proven ability to deliver client websites
            and collaborate through requirements, development, testing,
            deployment and ongoing support.
          </p>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="resume-section">
          <h3>Technical Skills:</h3>

          <ul className="check-list">
            <li>
              <strong>React.js:</strong> React.js, Functional Components,
              React Hooks, Component Reusability, Props and State,
              React Router, Protected Routes, Forms, State-driven UI
            </li>

            <li>
              <strong>Next.js:</strong> Next.js App Router, File-based
              Routing, Shared Layouts, Client and Server Components,
              Metadata, SEO
            </li>

            <li>
              <strong>Frontend Development:</strong> HTML5, CSS3, Bootstrap,
              Responsive Web Design, Mobile-first Development, UI Implementation
            </li>

            <li>
              <strong>API & Authentication:</strong> REST API Integration,
              Axios, WordPress REST API, JWT Authentication, Headless CMS,
              EmailJS
            </li>

            <li>
              <strong>Programming:</strong> JavaScript (ES6+), Promises,
              Async/Await, Fetch API
            </li>

            <li>
              <strong>Backend & CMS:</strong> PHP, MySQL, WordPress,
              WooCommerce, ACF, Custom Post Types, Gutenberg, Elementor
            </li>

            <li>
              <strong>Tools & Delivery:</strong> Git, GitHub, npm, Netlify,
              cPanel, Agile Collaboration, Performance Optimization, SEO
            </li>
          </ul>
        </section>

        {/* REACT AND NEXT.JS PROJECTS */}
        <section className="resume-section">
          <h3>React.js & Next.js Projects:</h3>

          <h4>1. Wave Capital — Corporate Website</h4>

          <p>
            <strong>Website:</strong>{" "}
            <a
              href="https://wavecapitallimited.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              wavecapitallimited.com
            </a>
          </p>

          <p>
            <strong>Technologies:</strong> React.js, Next.js App Router,
            REST APIs
          </p>

          <ul className="check-list">
            <li>
              Developed a responsive corporate website using reusable
              React components and Next.js App Router.
            </li>
            <li>
              Integrated a headless CMS workflow to manage pages, images,
              services, media and blog content.
            </li>
          </ul>

          <h4>2. West Zane Security — Content-driven Corporate Platform</h4>

          <p>
            <strong>Website:</strong>{" "}
            <a
              href="https://westzanesecurity.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              westzanesecurity.com
            </a>
          </p>

          <p>
            <strong>Technologies:</strong> React.js, Next.js App Router,
            REST APIs, JWT
          </p>

          <ul className="check-list">
            <li>
              Developed a content-driven corporate platform for services,
              products, industries, blogs and careers.
            </li>
            <li>
              Integrated REST APIs and JWT authentication to support
              secure content management workflows.
            </li>
            <li>
              Collaborated with an Agile team across frontend development,
              testing and production deployment.
            </li>
          </ul>

          <h4>3. Personal Portfolio — Next.js Application</h4>

          <p>
            <strong>Website:</strong>{" "}
            <a
              href="https://mazharali.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              mazharali.netlify.app
            </a>
          </p>

          <p>
            <strong>Technologies:</strong> React, Next.js, EmailJS, Netlify
          </p>

          <ul className="check-list">
            <li>
              Built a multi-page portfolio using App Router, shared layouts
              and page-level metadata for SEO.
            </li>
            <li>
              Implemented a filterable project gallery, theme switcher
              and validated contact form with EmailJS.
            </li>
            <li>
              Deployed the application on Netlify.
            </li>
          </ul>

          <h4>4. Additional React Projects</h4>

          <p>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/mazharwp"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/mazharwp
            </a>
          </p>

          <p>
            <strong>Technologies:</strong> React.js, React Router,
            Axios, WordPress REST API
          </p>

          <ul className="check-list">
            <li>
              Built a headless WordPress frontend with login,
              protected dashboard routes and blog pages.
            </li>
            <li>
              Contributed to the American Natural Processors React
              website using React and React Router.
            </li>
          </ul>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section className="resume-section">
          <h3>Professional Experience:</h3>

          <p>
            <strong>Company:</strong> Prologic Web Solutions
          </p>

          <p>
            <strong>Duration:</strong> May 2017 – Present
          </p>

          <h4>React.js / Next.js Frontend Developer</h4>

          <p>
            <strong>May 2022 – Present | 4+ Years</strong>
          </p>

          <ul className="check-list">
            <li>
              Develop and maintain responsive, component-based web
              application interfaces using React.js and Next.js.
            </li>
            <li>
              Build reusable React components, shared layouts,
              page routing, dashboards, protected routes and
              form-driven interfaces.
            </li>
            <li>
              Integrate REST APIs, WordPress REST API and JWT
              authentication to connect frontend applications
              with backend services.
            </li>
            <li>
              Apply React Hooks, React Router and Next.js App Router
              to deliver maintainable multi-page applications.
            </li>
            <li>
              Coordinate with clients and team members on requirements,
              issue resolution, testing, deployment and ongoing enhancements.
            </li>
          </ul>

          <h4>PHP / WordPress Developer</h4>

          <p>
            <strong>May 2017 – April 2022 | 5 Years</strong>
          </p>

          <ul className="check-list">
            <li>
              Developed and maintained business websites and web
              applications using PHP, WordPress, MySQL, HTML and CSS.
            </li>
            <li>
              Built and customized WordPress themes, plugins,
              WooCommerce stores, custom post types and
              ACF-powered functionality.
            </li>
            <li>
              Implemented e-commerce features including product
              catalogs, product filtering, event booking and
              customized user experiences.
            </li>
            <li>
              Handled website migration, cloning, restoration,
              maintenance and troubleshooting, including recovery
              of compromised or broken websites.
            </li>
            <li>
              Worked directly with clients to gather requirements,
              provide technical support and deliver website updates.
            </li>
          </ul>
        </section>

        {/* WORDPRESS PROJECTS */}
        <section className="resume-section">
          <h3>PHP, WordPress & WooCommerce Portfolio:</h3>

          <h4>E-commerce & Online Stores:</h4>

          <ul className="check-list">
            <li>
              <a href="https://acf-usa.org" target="_blank" rel="noopener noreferrer">
                acf-usa.org
              </a> — WooCommerce website with event booking,
              recipes and dynamic news content.
            </li>

            <li>
              <a href="https://bishopshill.com" target="_blank" rel="noopener noreferrer">
                bishopshill.com
              </a> — Customized WooCommerce store and product catalog.
            </li>

            <li>
              <a href="https://americannaturalprocessors.com" target="_blank" rel="noopener noreferrer">
                americannaturalprocessors.com
              </a> — Custom WordPress theme with ACF and WooCommerce.
            </li>
          </ul>

          <h4>Food, Catering & Manufacturing:</h4>

          <ul className="check-list">
            <li>
              <a href="https://gastonscatering.com" target="_blank" rel="noopener noreferrer">
                gastonscatering.com
              </a> — Catering website with menus and service packages.
            </li>

            <li>
              <a href="https://culinaryfuturefoundation.org" target="_blank" rel="noopener noreferrer">
                culinaryfuturefoundation.org
              </a> — Recipe and news platform.
            </li>

            <li>
              <a href="https://dnbending.com" target="_blank" rel="noopener noreferrer">
                dnbending.com
              </a> — Industrial manufacturing website with service
              highlights and document archives.
            </li>
          </ul>

          <h4>Corporate, Blog & Editorial:</h4>

          <ul className="check-list">
            <li>
              <a href="https://christabelllc.co" target="_blank" rel="noopener noreferrer">
                christabelllc.co
              </a> — Content-driven WordPress website.
            </li>

            <li>
              <a href="https://tendrepress.com" target="_blank" rel="noopener noreferrer">
                tendrepress.com
              </a> — Custom WordPress blog website.
            </li>

            <li>
              <a href="https://manandculture.com" target="_blank" rel="noopener noreferrer">
                manandculture.com
              </a> — News and editorial website.
            </li>
          </ul>

          <h4>Additional Client Websites:</h4>

          <ul className="check-list">
            <li>
              <a href="https://icar-iipr.org.in" target="_blank" rel="noopener noreferrer">
                icar-iipr.org.in
              </a>
            </li>

            <li>
              <a href="https://sonoranfleetcare.com" target="_blank" rel="noopener noreferrer">
                sonoranfleetcare.com
              </a>
            </li>

            <li>
              <a href="https://punampallabenterprises.com" target="_blank" rel="noopener noreferrer">
                punampallabenterprises.com
              </a>
            </li>

            <li>
              <a href="https://atomixresearch.com" target="_blank" rel="noopener noreferrer">
                atomixresearch.com
              </a>
            </li>

            <li>
              <a href="https://nvtalent.com" target="_blank" rel="noopener noreferrer">
                nvtalent.com
              </a>
            </li>

            <li>
              <a href="https://casavitac3.com" target="_blank" rel="noopener noreferrer">
                casavitac3.com
              </a>
            </li>

            <li>
              <a href="https://noahsmimiknits.com" target="_blank" rel="noopener noreferrer">
                noahsmimiknits.com
              </a>
            </li>

            <li>
              <a href="https://raghavagroup.in" target="_blank" rel="noopener noreferrer">
                raghavagroup.in
              </a>
            </li>

            <li>
              <a href="https://cherylkuckpdx.com" target="_blank" rel="noopener noreferrer">
                cherylkuckpdx.com
              </a>
            </li>
          </ul>
        </section>

        {/* WORDPRESS EXPERTISE */}
        <section className="resume-section">
          <h3>WordPress & E-commerce Expertise:</h3>

          <ul className="check-list">
            <li>Custom WordPress theme and plugin development.</li>
            <li>WooCommerce setup and product management.</li>
            <li>Advanced Custom Fields (ACF) and custom post types.</li>
            <li>Membership and LMS integration.</li>
            <li>Event booking functionality.</li>
            <li>Responsive design and SEO implementation.</li>
            <li>Performance optimization.</li>
            <li>Website migration and security best practices.</li>
            <li>
              End-to-end delivery from requirements gathering
              and development to content integration, testing
              and deployment.
            </li>
          </ul>
        </section>

        {/* EDUCATION */}
        <section className="resume-section">
          <h3>Education:</h3>

          <p>
            <strong>
              Bachelor of Technology (B.Tech), Computer Science
              and Engineering
            </strong>
          </p>

          <p>
            Dr. Ram Manohar Lohia Avadh University,
            Ayodhya, Uttar Pradesh
          </p>
        </section>

        {/* PROFESSIONAL STRENGTHS */}
        <section className="resume-section">
          <h3>Professional Strengths:</h3>

          <ul className="check-list">
            <li>Client Communication</li>
            <li>Cross-functional Collaboration</li>
            <li>Adaptability</li>
            <li>Problem Solving</li>
            <li>Ownership from Requirements to Deployment</li>
          </ul>
        </section>

        {/* DOWNLOAD RESUME */}
        <div className="download-section">
          <a
            href="/Mazhar_Ali_Frontend_Developer_Resume.pdf"
            download="Mazhar_Ali_Frontend_Developer_Resume.pdf"
            className="btn"
          >
            Download CV
          </a>
        </div>

      </div>
    </div>
  );
};

export default Resume;
