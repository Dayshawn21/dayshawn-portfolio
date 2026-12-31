import { useEffect, useRef, useState } from 'react';
import { trackEvent } from './analytics';
import {
  careerTimeline,
  experience,
  processSteps,
  profile,
  projects,
  rolePages,
  skills,
  type Project,
  type TailoredPage,
} from './content';
import { Icon } from './Icons';
import { DemoStrip, ShareLinkButton } from './OpenInterview';
import { useActiveSection } from './useActiveSection';

const navigation = [
  ['top', 'Home'],
  ['work', 'Projects'],
  ['experience', 'Experience'],
  ['about', 'About'],
  ['contact', 'Contact'],
] as const;
const sections = navigation.map(([id]) => id);

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon name="arrow-up-right" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Resume({ compact = false, label, source = 'page' }: { compact?: boolean; label?: string; source?: string }) {
  return (
    <a
      className={compact ? 'button compact' : 'button'}
      href={profile.resume}
      download
      onClick={() => trackEvent('resume_download', { source })}
    >
      <Icon name="download" />
      {label ?? (compact ? 'Resume' : 'Download Resume')}
    </a>
  );
}

function Header({ subpage }: { subpage: boolean }) {
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const section = useActiveSection(sections, header);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  function changeTheme() {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* Storage may be disabled. */
    }
  }
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [open]);
  const home = subpage ? '/' : '';
  return (
    <header ref={header}>
      <div className="wrap bar">
        <a className="brand" href={`${home}#top`} onClick={() => setOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 36 32">
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M0 3h10a13 13 0 0 1 0 26H0zm6 6v14h4a7 7 0 1 0 0-14zM21 3h15v6h-5v20h-6V9z"
            />
          </svg>
          {profile.name}
        </a>
        <button
          type="button"
          className="icon menu"
          ref={toggle}
          aria-controls="links"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav id="links" aria-label="Primary" className={open ? 'is-open' : ''}>
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={`${home}#${id}`}
              aria-current={(subpage ? id === 'work' : (section ?? 'top') === id) ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            type="button"
            className="icon"
            aria-label="Dark mode"
            aria-pressed={dark}
            onClick={changeTheme}
          >
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <Resume compact />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="headline">
      <div>
        <p className="role">
          Software engineer <span>/</span> {profile.location}
        </p>
        <h1 id="headline">I turn complicated workflows into software people use.</h1>
        <p className="intro">{profile.introduction}</p>
        <p className="seeking">
          Open to Full-Stack, Forward Deployed, Front-End and AI Engineering roles, onsite or remote.
        </p>
        <div className="actions">
          <a className="button primary" href="#demos">
            Try the live demos <Icon name="arrow-down" />
          </a>
          <a href="#work">
            See the projects <Icon name="arrow-right" />
          </a>
          <a href="#contact">
            Get in touch <Icon name="arrow-right" />
          </a>
        </div>
        <nav className="role-links" aria-label="Role-focused views">
          <span className="role-links-label">Role views:</span>
          {rolePages.map(page => (
            <a key={page.slug} className="pill-link" href={`/for/${page.slug}/`}>
              {page.navLabel}
            </a>
          ))}
        </nav>
      </div>
      <div className="findings">
        <h2 id="findings-title">What the tests showed</h2>
        <ul aria-labelledby="findings-title">
          {projects.map(project => (
            <li key={project.id}>
              <a href={`/projects/${project.id}/`}>
                <span className="stat">
                  <b>{project.stat.value}</b>
                  <small>{project.stat.label}</small>
                </span>
                <span className="what">
                  <b>
                    {project.name} <Icon name="arrow-right" />
                  </b>
                  {project.takeaway}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('demo_click', { demo: project.id })}
      >
        {project.report ? 'Replay demo' : 'Live app'}
        <Icon name="arrow-up-right" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {project.sourceUrl && <ExternalLink href={project.sourceUrl}>GitHub</ExternalLink>}
    </>
  );
}

function Projects() {
  return (
    <section className="band" id="work" aria-labelledby="project-title">
      <div className="wrap">
        <h2 id="project-title">Featured projects</h2>
        <div className="projects">
          {projects.map(project => {
            const image = project.thumbnail;
            const url = `/projects/${project.id}/`;
            return (
              <article id={project.id} key={project.id}>
                <a className="preview" href={url} aria-label={`Read the ${project.name} case study`}>
                  {image && (
                    <img
                      src={image.src}
                      srcSet={
                        image.smallSrc ? `${image.smallSrc} 640w, ${image.src} ${image.width}w` : undefined
                      }
                      sizes="(max-width: 899px) 90vw, (max-width: 1364px) 55vw, 744px"
                      alt=""
                      width={image.width}
                      height={image.height}
                    />
                  )}
                </a>
                <div className="project-copy">
                  <p className="role">{project.tagline}</p>
                  <h3>
                    <a href={url}>{project.name}</a>
                  </h3>
                  <p>{project.summary}</p>
                  <p className="finding">{project.takeaway}</p>
                  <div className="links">
                    <a href={url}>
                      Case study <Icon name="arrow-right" />
                    </a>
                    {!!project.pipeline.length && <a href={`${url}#architecture`}>Architecture</a>}
                  </div>
                  <div className="links">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Background() {
  return (
    <>
      <section className="block" id="experience" aria-labelledby="jobs">
        <div className="wrap">
          <h2 id="jobs">Professional experience</h2>
          {experience.map(job => (
            <article key={job.employer}>
              <dl className="metrics">
                {job.metrics.map(([value, label]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="split">
                <div>
                  <h3>{job.employer}</h3>
                  <p>
                    {job.role}
                    <br />
                    {job.period}
                  </p>
                </div>
                <div>
                  <p>{job.introduction}</p>
                  {job.work.map((work, i) => (
                    <details key={work.name} open={i === 0}>
                      <summary>
                        {work.name} <small>{work.technologies}</small>
                      </summary>
                      <p>{work.context}</p>
                      <ul>
                        {work.highlights.map(line => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap block" id="about" aria-labelledby="bio">
        <div className="split">
          <h2 id="bio">About me</h2>
          <div>
            <p>
              I’m Dayshawn, a software engineer in Houston. At Visualutions, I joined the VisDental team
              before launch, participating in analyst-led customer calls and building the reporting screens
              staff used to filter records, compare results and export data.
            </p>
            <p>
              My favorite part was working out what someone meant when they asked for a change. I like being
              able to explain it twice, once in the language of the front desk and once in the language of the
              engineering team.
            </p>
            <p>
              That’s why I’m looking at Full-Stack, Forward Deployed, Front-End and AI Engineering roles in
              any industry. In my independent work, I’ve gone deeper into APIs, data pipelines and AI
              evaluation so I can follow a problem from the first conversation through deployment.
            </p>
            <p className="education">
              <strong>Education:</strong> B.A., Computer Investigation and Criminal Justice, St. Ambrose
              University, 2012, including nine computer science courses.
            </p>
          </div>
        </div>
        <div className="split method">
          <h3>Career path</h3>
          <ol className="timeline">
            {careerTimeline.map(item => (
              <li key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <strong className="lesson">{item.title}</strong>
                  {item.detail && <p>{item.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="split method">
          <h3>How I work</h3>
          <div>
            {processSteps.map(step => (
              <p key={step.question}>
                <strong className="lesson">{step.question}</strong> {step.story}{' '}
                <a href={step.href}>
                  {step.link}
                  <Icon name="arrow-right" />
                </a>
              </p>
            ))}
          </div>
        </div>
        <table>
          <caption>Technical skills</caption>
          <thead>
            <tr>
              <th>Capability</th>
              <th>Professional experience</th>
              <th>Independent projects</th>
            </tr>
          </thead>
          <tbody>
            {skills.map(([title, job, project]) => (
              <tr key={title}>
                <th scope="row">{title}</th>
                <td>{job || 'Independent work only'}</td>
                <td>{project}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rd-note">
          <strong>Active R&amp;D:</strong> Prototyping retrieval-augmented generation with embeddings and
          pgvector search in a local Lineform experiment, and conducting early customer discovery on a
          synthetic-data restaurant delivery credit tracker prototype.
        </p>
      </section>
    </>
  );
}

function Pipeline({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0);
  if (!project.pipeline.length) return null;
  const stage = project.pipeline[selected];
  return (
    <section id="architecture" aria-labelledby="system">
      <h2 id="system">System architecture</h2>
      <p>Choose a stage to see how it works.</p>
      <ol className="pipeline">
        {project.pipeline.map(({ name, icon }, i) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={selected === i}
              aria-controls="stage"
              onClick={() => setSelected(i)}
            >
              <Icon name={icon} />
              {name}
            </button>
          </li>
        ))}
      </ol>
      <div id="stage" aria-live="polite" aria-atomic="true">
        <p className="role">{stage.technology}</p>
        <h3>{stage.heading}</h3>
        <p>{stage.description}</p>
      </div>
    </section>
  );
}

function Study({ project }: { project: Project }) {
  const image = project.screenshot;
  return (
    <article className="study wrap">
      <a href="/#work">← All projects</a>
      <p className="role">{project.role}</p>
      <h1>{project.name}</h1>
      <p className="intro">{project.summary}</p>
      <div className="links">
        <ProjectLinks project={project} />
        {project.secondaryLive && (
          <ExternalLink href={project.secondaryLive.url}>{project.secondaryLive.label}</ExternalLink>
        )}
        {!!project.pipeline.length && (
          <a href="#architecture">
            Architecture <Icon name="arrow-down" />
          </a>
        )}
        <a href="#evaluation">
          Results <Icon name="arrow-down" />
        </a>
      </div>
      <p className="finding">{project.takeaway}</p>
      {project.liveNote && <p>{project.liveNote}</p>}
      {image && (
        <figure>
          <picture>
            <source
              media="(max-width: 600px)"
              srcSet={image.mobileSrc}
              width={image.mobileWidth}
              height={image.mobileHeight}
            />
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
          </picture>
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      )}
      <h2>The problem</h2>
      <p>{project.problem}</p>
      <h3>Requirements and constraints</h3>
      <p>{project.constraints}</p>
      <h3>What I built</h3>
      <p>{project.implementation}</p>
      <Pipeline project={project} />
      <h2>Engineering decisions</h2>
      <p>{project.technologies.join(' · ')}</p>
      {project.decisions.map((decision, i) => (
        <details key={decision.area} id={`${project.id}-decision-${i + 1}`}>
          <summary>{decision.area}</summary>
          <p>{decision.description}</p>
          <p>
            <strong className="lesson">What I learned</strong> {decision.lesson}
          </p>
        </details>
      ))}
      {project.explanationUrl && (
        <ExternalLink href={project.explanationUrl}>Technical walkthrough</ExternalLink>
      )}
      <h2 id="evaluation">Testing and evaluation</h2>
      <p>{project.test}</p>
      <h3>Results</h3>
      <p>{project.result}</p>
      {project.example && <p>{project.example}</p>}
      {project.report && <ExternalLink href={project.report}>Held-out evaluation report</ExternalLink>}
      <h2>Challenges and trade-offs</h2>
      <p>{project.tradeoff}</p>
      <h3>What I’d improve next</h3>
      <p>{project.next}</p>
      <a href="/#work">← All projects</a>
    </article>
  );
}

function TailoredPageView({ page }: { page: TailoredPage }) {
  const startProject = projects.find(p => p.id === page.startHereSlug) ?? projects[0];
  const otherProjects = projects.filter(p => p.id !== startProject.id);

  return (
    <article className="study wrap tailored-page">
      <div className="tailored-nav">
        <a href="/">← Full portfolio</a>
        <nav className="role-links" aria-label="Switch role view">
          {rolePages.map(item => (
            <a
              key={item.slug}
              className="pill-link"
              href={`/for/${item.slug}/`}
              aria-current={item.slug === page.slug ? 'page' : undefined}
            >
              {item.navLabel}
            </a>
          ))}
        </nav>
      </div>

      <p className="role">{page.eyebrow}</p>
      <h1>{page.title}</h1>
      <p className="intro">{page.intro}</p>
      <p className="seeking">{page.seeking}</p>

      <div className="actions">
        <Resume source={`role-${page.slug}`} />
        <a
          className="button primary"
          href={`mailto:${profile.email}`}
          onClick={() => trackEvent('contact_click', { source: `role-${page.slug}` })}
        >
          <Icon name="mail" />
          Email {profile.email}
        </a>
        <ShareLinkButton path={`/for/${page.slug}/`} intro={page.shareIntro} target={`role-${page.slug}`} />
      </div>

      <h2>Relevant skills</h2>
      <ul className="focus-tags" aria-label={`Highlighted skills for ${page.navLabel}`}>
        {page.focusSkills.map(skill => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h2>Highlights</h2>
      <ul>
        {page.highlights.map(item => (
          <li key={item.text}>
            <strong>{item.kind}:</strong> {item.text}
          </li>
        ))}
      </ul>

      <h2>Start with this project</h2>
      <section className="oi-card tailored-featured">
        <p className="role">
          {startProject.tagline} <span>/</span> {startProject.role}
        </p>
        <h3>
          <a href={`/projects/${startProject.id}/`}>{startProject.name}</a>
        </h3>
        <p>{page.startHereReason}</p>
        <p className="finding">{startProject.takeaway}</p>
        <div className="links">
          <a href={`/projects/${startProject.id}/`}>
            Case study <Icon name="arrow-right" />
          </a>
          <ProjectLinks project={startProject} />
        </div>
      </section>

      <h2>More projects</h2>
      <div className="tailored-grid">
        {otherProjects.map(project => (
          <section className="oi-card" key={project.id}>
            <p className="role">{project.tagline}</p>
            <h3>
              <a href={`/projects/${project.id}/`}>{project.name}</a>
            </h3>
            <p>{project.summary}</p>
            <div className="links">
              <a href={`/projects/${project.id}/`}>
                Case study <Icon name="arrow-right" />
              </a>
              <ProjectLinks project={project} />
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

export default function App({ slug, roleSlug }: { slug?: string; roleSlug?: string }) {
  const project = projects.find(item => item.id === slug);
  const rolePage = rolePages.find(item => item.slug === roleSlug);

  useEffect(() => {
    if (project) {
      const decision = document.getElementById(location.hash.slice(1));
      if (decision instanceof HTMLDetailsElement) decision.open = true;
      return;
    }
    if (rolePage) return;
    function legacyLink() {
      const hash = location.hash.slice(1);
      const target = projects.find(
        item =>
          hash === (item.id === 'lineform' ? 'case-study' : `${item.id}-case-study`) ||
          hash.startsWith(`${item.id}-decision-`),
      );
      if (target)
        location.replace(`/projects/${target.id}/${hash.includes('-decision-') ? location.hash : ''}`);
    }
    legacyLink();
    window.addEventListener('hashchange', legacyLink);
    return () => window.removeEventListener('hashchange', legacyLink);
  }, [project, rolePage]);

  const isSubpage = Boolean(project || rolePage);

  return (
    <>
      <div id="top" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header subpage={isSubpage} />
      <main id="main" tabIndex={-1}>
        {project ? (
          <Study project={project} />
        ) : rolePage ? (
          <TailoredPageView page={rolePage} />
        ) : (
          <>
            <Hero />
            <DemoStrip />
            <Projects />
            <Background />
          </>
        )}
        <section id="contact" className="band" aria-labelledby="connect">
          <div className="wrap split">
            <div>
              <h2 id="connect">Let’s connect</h2>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => trackEvent('contact_click', { source: 'footer' })}
              >
                {profile.email}
                <Icon name="mail" />
              </a>
            </div>
            <div>
              <p>
                I’m open to Full-Stack, Forward Deployed, Front-End and AI Engineering roles, onsite or
                remote.
              </p>
              <div className="links">
                <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
                <Resume source="footer" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © {profile.year} {profile.name}
        <a href="#top">
          Back to top <Icon name="arrow-up" />
        </a>
      </footer>
    </>
  );
}
