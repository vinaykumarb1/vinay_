import React, { useLayoutEffect, useState } from 'react';
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const contactEmail = 'vinayrajkumar56@gmail.com';

const projects = [
  {
    number: '01',
    name: "Kid's Toy Shop",
    type: 'E-commerce website',
    description: 'A toy shop for curious minds, cozy cuddles, and hours of imaginative play.',
    highlights: ['Live website', 'Online storefront', 'Toy collections'],
    className: 'project-card--goodwell',
    projectUrl: 'https://a-toy-shop.vercel.app/',
    actionLabel: 'Visit live project',
    visual: (
      <img
        className="project-preview-image"
        src="/project-toy-shop.svg"
        alt="Preview of the Kid's Toy Shop e-commerce website"
      />
    ),
  },
  {
    number: '02',
    name: 'SEAD Stock Management System',
    type: 'Stock management system',
    description: 'A system for organizing inventory and managing stock operations.',
    highlights: ['Inventory management', 'Stock tracking', 'GitHub repository'],
    className: 'project-card--stock',
    projectUrl: 'https://github.com/vinaykumarb1/SEAD_STOCKMANAGEMENTSYSTEM',
    actionLabel: 'View source code',
    visual: (
      <img
        className="project-preview-image"
        src="/project-sead-stock.svg"
        alt="Preview of the SEAD stock management system"
      />
    ),
  },
];

const skillGroups = [
  {
    name: 'Frontend Development',
    skills: ['React', 'JavaScript', 'TypeScript', 'HTML & CSS', 'Responsive UI'],
  },
  {
    name: 'Full-Stack Development',
    skills: ['Java', 'Node.js', 'Express', 'REST APIs', 'MongoDB', 'SQL', 'Git & GitHub'],
  },
  {
    name: 'AI / ML Engineering',
    skills: ['Python', 'NumPy', 'Pandas', 'scikit-learn', 'TensorFlow', 'NLP'],
  },
];

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.25 10h11.5M10.25 4.5l5.5 5.5-5.5 5.5" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState('');
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'
  ));
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const bikePosition = useTransform(scrollProgress, [0, 1], ['0%', '100%']);
  const wheelRotation = useTransform(scrollProgress, [0, 1], [0, 1440]);
  const revealProps = {
    initial: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 },
    whileInView: prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: prefersReducedMotion ? 0.25 : 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  };
  const heroTitleVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0.08 : 0.18,
        staggerChildren: prefersReducedMotion ? 0.08 : 0.14,
      },
    },
  };
  const heroTitleLineVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.25 : 0.5,
        ease: 'easeOut',
      },
    },
  };

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  function handleContactSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const message = String(formData.get('message') ?? '');
    const subject = `Portfolio inquiry from ${name}`;
    const body = `From: ${name}\nEmail: ${email}\n\n${message}`;

    setContactStatus('Your email app will open with a draft. Send it there to complete your message.');
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className="scroll-progress"
        style={{ scaleX: scrollProgress }}
        aria-hidden="true"
      />
      <div className="scroll-bike-track" aria-hidden="true">
        <m.svg
          className="scroll-bike"
          viewBox="0 0 56 40"
          style={{ left: prefersReducedMotion ? '0%' : bikePosition }}
        >
          <m.g style={{ rotate: wheelRotation, transformBox: 'fill-box', transformOrigin: 'center' }}>
            <circle className="bike-wheel" cx="10" cy="29" r="8" />
            <path className="bike-spoke" d="M10 21v16m-8-8h16" />
          </m.g>
          <m.g style={{ rotate: wheelRotation, transformBox: 'fill-box', transformOrigin: 'center' }}>
            <circle className="bike-wheel" cx="46" cy="29" r="8" />
            <path className="bike-spoke" d="M46 21v16m-8-8h16" />
          </m.g>
          <path className="bike-frame" d="m10 29 13-17 9 17H10l11-12m2-5h7m2 17 6-14h7m-7 0 5 4" />
          <circle className="bike-rider" cx="23" cy="5" r="3" />
          <path className="bike-rider" d="m22 9-5 8 8 2m-5-8 9 3 4-4" />
        </m.svg>
      </div>
      <m.header
        className="site-header"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.25 : 0.5, ease: 'easeOut' }}
      >
        <a className="wordmark" href="#home" aria-label="Vinay Kumar B, home" onClick={closeMenu}>
          vinay<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <a className="availability" href="#contact">
          <span className="availability-dot" />
          <span>Available for select projects</span>
        </a>
        <m.button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.9, rotate: 12 }}
        >
          {theme === 'light' ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
            </svg>
          )}
        </m.button>
        <m.button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        >
          <span />
          <span />
        </m.button>
        <AnimatePresence>
          {menuOpen && (
            <m.nav
              className="mobile-menu"
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0.16 : 0.18 }}
            >
              {navigation.map((item) => (
                <a href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>
              ))}
            </m.nav>
          )}
        </AnimatePresence>
      </m.header>

      <main>
        <section className="hero page-grid" id="home">
          <m.div
            className="hero-copy"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, delay: 0.12, ease: 'easeOut' }}
          >
            <p className="eyebrow"><span>Full-stack developer</span> · Frontend · AI/ML</p>
            <m.h1 initial="hidden" animate="visible" variants={heroTitleVariants}>
              <m.span className="hero-title-line" variants={heroTitleLineVariants}>Full-stack.</m.span>
              <br />
              <m.span className="hero-title-line" variants={heroTitleLineVariants}>Frontend.</m.span>
              <br />
              <m.span className="hero-title-line accent-word" variants={heroTitleLineVariants}>AI / ML.</m.span>
            </m.h1>
            <div className="hero-bottom">
              <p className="hero-intro">
                I’m Vinay Kumar B — a developer working across full-stack
                applications, frontend experiences, and AI/ML solutions.
              </p>
              <div className="hero-actions">
                <m.a
                  className="button button--dark"
                  href="#projects"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                >
                  View projects <ArrowIcon />
                </m.a>
                <m.a
                  className="button button--quiet"
                  href="#contact"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                >
                  Contact me
                </m.a>
              </div>
            </div>
          </m.div>
          <m.div
            className="hero-art"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.3 : 0.8, delay: 0.2 }}
          >
            <m.img
              className="profile-photo"
              src="/vinay-profile.png"
              alt="Portrait of Vinay Kumar B"
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={prefersReducedMotion ? undefined : { y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
            />
            <div className="art-caption"><span>Vinay Kumar B</span><span>Full-stack · AI/ML</span></div>
          </m.div>
        </section>

        <m.section className="about-section" id="about" {...revealProps}>
          <div className="about-inner section-wrap">
            <div className="about-heading">
              <p className="eyebrow">A bit about me</p>
              <h2>Curious by<br />nature. <span className="accent-word">Builder</span><br />by choice.</h2>
              <div className="about-sticker" aria-hidden="true">✳</div>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I develop thoughtful, dependable web experiences with a focus
                on usability, clarity, and quality.
              </p>
              <p>
                I bring together polished frontend interfaces and reliable
                backend systems to create practical solutions. I also explore
                how AI and machine learning can address real-world challenges,
                with an emphasis on maintainable code and meaningful outcomes.
              </p>
              <div className="about-details">
                <div><span>Focus</span><strong>Full-stack development</strong></div>
                <div><span>Specialty</span><strong>Frontend engineering</strong></div>
                <div><span>Exploring</span><strong>AI / ML engineering</strong></div>
              </div>
              <a className="text-link about-link" href={`mailto:${contactEmail}`}>
                Let’s work together <ArrowIcon />
              </a>
            </div>
          </div>
        </m.section>

        <m.section className="skills-section section-wrap" id="skills" {...revealProps}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">What I work with</p>
              <h2>Skills &amp; tools<span className="accent-word">.</span></h2>
            </div>
            <p className="section-note">The right tool for the<br />right problem</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <m.article
                className="skill-card"
                key={group.name}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.1,
                }}
              >
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.name}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </m.article>
            ))}
          </div>
        </m.section>

        <m.section className="work-section section-wrap" id="projects" {...revealProps}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected projects</p>
              <h2>Recent projects<span className="accent-word">.</span></h2>
            </div>
            <p className="section-note">E-commerce and<br />inventory management</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <m.article
                className={`project-card ${project.className}`}
                key={project.number}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={prefersReducedMotion ? undefined : {
                  y: -8,
                  rotateX: index % 2 === 0 ? -1.5 : 1.5,
                  rotateY: index % 2 === 0 ? 1.5 : -1.5,
                  transition: { duration: 0.24 },
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.25 : 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.12,
                  ease: 'easeOut',
                }}
              >
                <div className="project-visual" aria-label={`${project.name} project artwork`}>
                  {project.visual}
                </div>
                <div className="project-info">
                  <span className="project-number">{project.number}</span>
                  <div className="project-title-wrap">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <ul className="technology-list" aria-label={`${project.name} highlights`}>
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <m.a
                      className="project-link"
                      href={project.projectUrl ?? `mailto:${contactEmail}?subject=${encodeURIComponent(project.emailSubject)}`}
                      target={project.projectUrl ? '_blank' : undefined}
                      rel={project.projectUrl ? 'noreferrer' : undefined}
                      whileHover={prefersReducedMotion ? undefined : { x: 3 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    >
                      {project.actionLabel ?? 'Request case study'} <ArrowIcon diagonal />
                    </m.a>
                  </div>
                  <span className="project-type">{project.type}</span>
                </div>
              </m.article>
            ))}
          </div>
        </m.section>

        <m.section className="contact-section section-wrap" id="contact" {...revealProps}>
          <p className="eyebrow">Have a good one in mind?</p>
          <div className="contact-row">
            <div className="contact-heading">
              <h2>Let’s make<br /><span className="italic-word">it matter.</span></h2>
              <p className="contact-email">
                Gmail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>
              <p className="contact-phone">
                Phone: <a href="tel:+917259242821">+917259242821</a>
              </p>
              <div className="social-links">
                <a href="https://github.com/vinaykumarb1" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
                <a href="https://www.linkedin.com/in/vinaykumarb1/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              </div>
            </div>
            <div className="contact-form-wrap">
              <h3>Send a note</h3>
              <p>Your email app will open with a ready-to-send draft.</p>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-row">
                  <label>
                    Your name
                    <input autoComplete="name" name="name" placeholder="Jamie Lee" required />
                  </label>
                  <label>
                    Email address
                    <input autoComplete="email" name="email" type="email" placeholder="jamie@example.com" required />
                  </label>
                </div>
                <label>
                  Message
                  <textarea name="message" rows="4" placeholder="Tell me a little about your project..." required />
                </label>
                <m.button
                  className="contact-button"
                  type="submit"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                >
                  Create email draft <ArrowIcon />
                </m.button>
                <p className="form-status" role="status" aria-live="polite">{contactStatus}</p>
              </form>
            </div>
          </div>
          <span className="contact-decoration" aria-hidden="true">✳</span>
        </m.section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home" aria-label="Back to top">vinay<span>.</span></a>
        <span>© 2026 Vinay Kumar B. Made with intention.</span>
        <div className="social-links">
          <a href="https://github.com/vinaykumarb1" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
          <a href="https://www.linkedin.com/in/vinaykumarb1/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
        </div>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </footer>
    </LazyMotion>
  );
}

export default App;
