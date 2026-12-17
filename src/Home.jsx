import { useEffect, useState } from 'react'
import Scene from './Scene'
import './Home.css'

function Home() {
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false)
    }, 2800)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="portfolio">

      {showWelcome && (
        <div className="welcome-screen">
          <div className="welcome-content">
            <span className="welcome-label">SAAD'S PORTFOLIO</span>
            <h1>WELCOME<span>.</span></h1>
            <p>Glad you're here.</p>
            <div className="welcome-line">
              <div className="welcome-progress"></div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo"><span>SAAD.</span></div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">DEVELOPER · PAKISTAN</p>

          <h1>
            Building Digital
            <br />
            <span>Experiences.</span>
          </h1>

          <p className="hero-description">
            I'm Saad, a developer interested in web development,
            software engineering and interactive digital experiences.
            I build applications using modern web technologies and code.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-scene">
          <Scene />
        </div>

        <div className="hero-scroll">
          SCROLL TO EXPLORE ↓
        </div>
      </section>

      {/* About */}
      <section className="about section" id="about">
        <p className="eyebrow">01 / ABOUT ME</p>
        <h2>Turning ideas into <span>reality.</span></h2>

        <p>
          I'm Saad, a developer from Pakistan passionate about
          building websites, applications and interactive experiences.
          I have worked with frontend technologies, PHP-based backend
          development and database-driven applications.

          I'm currently pursuing ADSE / ACCP AI at Aptech,
          developing my programming knowledge and practical
          software development skills.
        </p>
      </section>

      {/* Skills */}
      <section className="skills section" id="skills">
        <p className="eyebrow">02 / MY TOOLKIT</p>
        <h2>Technologies I work with.</h2>

        <div className="skills-grid">
          <div>
            <h3>Frontend Development</h3>
            <p>HTML5 · CSS3 · JavaScript · jQuery · Bootstrap</p>
          </div>

          <div>
            <h3>Web Technologies</h3>
            <p>AJAX · JSON · XML</p>
          </div>

          <div>
            <h3>Backend & Programming</h3>
            <p>PHP · Laravel · C# · .NET</p>
          </div>

          <div>
            <h3>Databases</h3>
            <p>MySQL · SQL Server · T-SQL · phpMyAdmin</p>
          </div>

          <div>
            <h3>Tools & Platforms</h3>
            <p>VS Code · XAMPP · WAMP · GitHub · WordPress</p>
          </div>

          <div>
            <h3>Creative Development</h3>
            <p>React · Vite · Three.js · React Three Fiber · Drei</p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section" id="education">
        <p className="eyebrow">03 / EDUCATION</p>
        <h2>My learning <span>journey.</span></h2>

        <div className="project-grid">
          <article className="project-card">
            <span>IN PROGRESS · 4TH SEMESTER</span>
            <h3>ADSE / ACCP AI</h3>
            <p>Aptech Learning</p>
          </article>

          <article className="project-card">
            <span>PRE-ENGINEERING</span>
            <h3>Intermediate</h3>
            <p>Government Degree Boys College Gulzar-e-Hijri, Karachi.</p>
          </article>
        </div>
      </section>

      {/* Projects */}
      <section className="projects section" id="projects">
        <p className="eyebrow">04 / SELECTED WORK</p>
        <h2>Things I've built.</h2>

        <div className="project-grid">

          <article className="project-card">
            <span>01 · COMPLETED</span>
            <h3>Movie Booking System</h3>
            <p>
              A team-based, database-driven movie booking
              application developed using PHP and MySQL.
              Includes frontend interfaces and booking functionality.
            </p>
            <p className="project-tech">
              PHP · MySQL · HTML · CSS · Bootstrap · JavaScript · jQuery
            </p>
          </article>

          <article className="project-card">
            <span>02 · UNDER DEVELOPMENT</span>
            <h3>AutoTrust</h3>
            <p>
              A home-visit vehicle maintenance platform designed
              to simplify service booking, vehicle records,
              price estimates and service tracking.
            </p>
            <p className="project-tech">
              Web Development · Database Systems
            </p>
          </article>

          <article className="project-card">
            <span>03 · IN PROGRESS</span>
            <h3>Interactive 3D Portfolio</h3>
            <p>
              A personal portfolio experimenting with 3D graphics,
              animated spheres, rotating rings and particle systems.
            </p>
            <p className="project-tech">
              React · Vite · Three.js · React Three Fiber · Drei
            </p>
          </article>

        </div>
      </section>

      {/* Contact */}
      <section className="contact section" id="contact">
        <p className="eyebrow">05 / GET IN TOUCH</p>
        <h2>Have a project in mind?</h2>

        <p>
          Interested in collaboration, development opportunities
          or discussing technology? Let's connect.
        </p>

<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=xeonlatin@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="primary-button"
>
  Email Me →
</a>

        <div className="contact-links">
          <a href="https://wa.me/923350478062" target="_blank" rel="noreferrer">
            WhatsApp
          </a>

          <a href="https://www.linkedin.com/in/m-saad-766506360/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a href="https://github.com/xeonlatin" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Saad. Built with React.</p>
        <p>Designed & Developed with curiosity.</p>
      </footer>

    </main>
  )
}

export default Home
