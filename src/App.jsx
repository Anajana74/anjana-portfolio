
import './App.css'
import './App.css'
import './enhance.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">ANJANA.</a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">

          <span className="welcome">
            ✨ WELCOME TO MY PORTFOLIO
          </span>

          <h1>
            Hi, I'm <span>Anjana V R</span> 👋
          </h1>

          <h2>Software Developer</h2>

          <p>
            I build responsive web applications, integrate APIs,
            and create user-friendly digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              &lt;/&gt; View My Projects
            </a>

       <a
  href="/Anjana-CV.pdf"
  className="secondary-btn"
  download="Anjana-CV.pdf"
>
  ↓ Download CV
</a>
          </div>

          <div className="social-links">
            <a href="https://github.com/Anajana74" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/anjanavr" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:anjanavr23@gmail.com">Email</a>
          </div>
        </div>

        <div className="hero-image">
  <img
    src="/profile.jpg"
    alt="Anjana - Software Developer"
    className="profile-photo"
  />

  <div className="floating-icon code-icon">&lt;/&gt;</div>
  <div className="floating-icon laptop-icon">💻</div>
</div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-image">
          <div className="about-image-box">
            💻
            <span>Turning ideas into digital experiences</span>
          </div>
        </div>

        <div className="about-content">
          <h2>About <span>Me</span></h2>
          <p>
            I'm Anjana V R, a passionate Software Developer and MCA
            graduate with experience in developing responsive web
            applications, building backend services, integrating REST
            APIs, and working with databases.
          </p>

          <div className="about-details">
            <div>
              <span>🎓</span>
              <div>
                <strong>Education</strong>
                <p>Master of Computer Applications (MCA)</p>
              </div>
            </div>

            <div>
              <span>📍</span>
              <div>
                <strong>Location</strong>
                <p>Kerala, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <h2>Technical <span>Skills</span></h2>
        <p className="section-subtitle">
          Technologies and tools I work with
        </p>

        <div className="skills-grid">
          {[
            'React.js',
            'JavaScript',
            'HTML5',
            'CSS3',
            'Node.js',
            'ASP.NET Core',
            'MySQL',
            'MongoDB',
            'Git & GitHub',
            'REST APIs'
          ].map((skill) => (
            <div className="skill-card" key={skill}>
              <span>✦</span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>


      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <h2>Featured <span>Projects</span></h2>
        <p className="section-subtitle">
          Some of the projects I've worked on
        </p>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-image project-one">
              <span>📊</span>
            </div>

            <div className="project-info">
              <h3>Product Management System</h3>
              <p>
                A full-stack web application to manage products,
                categories, stock, prices and sales with an admin dashboard.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>ASP.NET Core</span>
                <span>MySQL</span>
              </div>

              <a
                href="https://github.com/Anajana74/ProductManagement"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image project-two">
              <span>🤖</span>
            </div>

            <div className="project-info">
              <h3>Weapon Detection System</h3>
              <p>
                A computer vision project designed to detect weapons
                in real-time CCTV footage using deep learning.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>YOLOv5</span>
                <span>OpenCV</span>
              </div>

              <a
                href="https://github.com/Anajana74/Weapon-detection"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                GitHub ↗
              </a>
            </div>
          </div>

        </div>
      </section>



      {/* Experience Section */}
      <section className="experience-section" id="experience">
        <h2>My <span>Experience</span></h2>
        <p className="section-subtitle">
          My professional journey
        </p>

        <div className="experience-card">
          <div className="experience-dot"></div>

          <div className="experience-details">
            <span className="experience-date">
              April 2024 – Present
            </span>

            <h3>Software Developer</h3>
            <h4>Selacto Solutions Pvt Ltd</h4>
            <p>Ernakulam, Kerala</p>

            <ul>
              <li>Developing and maintaining web applications.</li>
              <li>Building responsive user interfaces using React.</li>
              <li>Integrating APIs and working with databases.</li>
              <li>Implementing new features and resolving application issues.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <h2>Get In <span>Touch</span></h2>
        <p className="section-subtitle">
          I'm open to new opportunities and collaborations.
          Feel free to reach out!
        </p>

        <div className="contact-card">
          <div className="contact-item">
            <span>✉️</span>
            <a href="mailto:anjanavr23@gmail.com">
              anjanavr23@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>💼</span>
            <a href="https://linkedin.com/in/anjanavr"
              target="_blank" rel="noreferrer">
              LinkedIn Profile
            </a>
          </div>

          <div className="contact-item">
            <span>🐙</span>
            <a href="https://github.com/Anajana74"
              target="_blank" rel="noreferrer">
              github.com/Anajana74
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-logo">ANJANA.</a>
        <p>© 2026 Anjana V R. All Rights Reserved.</p>
        <a href="#home">Back to Top ↑</a>
      </footer>




    </div>
  )
}

export default App
