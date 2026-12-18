'use client';
import { useState, useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Mail,
  MapPin,
  Download,
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Pause,
  Play,
  Terminal,
  Copy,
  Check,
  GraduationCap,
  CodeXml,
  ScanEye,
  Cpu,
} from 'lucide-react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { MotionPausedContext } from '@/components/motion-preferences';
import { profile, experience, education, expertise } from './content';
import { studies, cv } from './cases';
import { StudyPage } from './portfolio-sections';
import PortfolioTerminal from './terminal';
import { Artwork, Aurora } from './art';
import Fingerprint from './orbit';
import SpotlightCard from '@/components/react-bits/SpotlightCard';
import ShinyText from '@/components/react-bits/ShinyText';

const nav = [
  ['top', 'Home'],
  ['work', 'Projects'],
  ['journey', 'Experience'],
  ['expertise', 'Skills'],
  ['about', 'About'],
];
const filters = [
  'All',
  'Application security',
  'Threat intelligence',
  'Detection',
  'Privacy',
];
function Socials() {
  return (
    <div className="socials">
      <a
        aria-label="GitHub"
        title="GitHub"
        href={profile.github}
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.58.1.8-.26.8-.56v-2.2c-3.26.7-3.95-1.38-3.95-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.06-.73.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.6-.3-5.33-1.3-5.33-5.79 0-1.28.46-2.32 1.21-3.14-.12-.3-.52-1.5.12-3.09 0 0 .98-.31 3.22 1.2A11.2 11.2 0 0 1 12 6.25c.99 0 1.98.13 2.91.39 2.23-1.51 3.22-1.2 3.22-1.2.64 1.59.24 2.79.12 3.09.76.82 1.21 1.86 1.21 3.14 0 4.49-2.74 5.49-5.34 5.78.42.36.79 1.08.79 2.18v3.2c0 .31.21.67.81.56A11.7 11.7 0 0 0 12 .6Z" />
        </svg>
      </a>
      <a
        aria-label="LinkedIn"
        title="LinkedIn"
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM5 10v9h3v-9Zm1.5-5.4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10.2 10v9h3v-4.6c0-2.8 3.4-2.8 3.4 0V19h3v-5.5c0-4.7-4.8-4.6-6.4-2.5v-1Z"
            fillRule="evenodd"
          />
        </svg>
      </a>
      <a
        aria-label="Email Anmol"
        title={profile.email}
        href={'mailto:' + profile.email}
      >
        <Mail />
      </a>
    </div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/favicon.svg" alt="" width="35" height="35" />
      Anmol Sharma
    </a>
  );
}
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="icon"
      aria-label={copied ? 'Copied' : 'Copy email address'}
      title={copied ? 'Copied' : 'Copy email'}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          window.prompt('Copy email', profile.email);
        }
      }}
    >
      {copied ? <Check /> : <Copy />}
    </button>
  );
}
export default function Home() {
  const [light, setLight] = useState(false);
  const { scrollYProgress } = useScroll();
  const systemReduced = !!useReducedMotion();
  useEffect(() => {
    document.documentElement.className = light ? 'light' : 'dark';
  }, [light]);
  function toggleMode() {
    setLight(!light);
    try {
      localStorage.setItem('anmol-portfolio-theme', light ? 'dark' : 'light');
    } catch {}
  }
  const [paused, setPaused] = useState(false),
    reduce = systemReduced || paused;
  const entrance = {
    initial: false,
    whileInView: reduce ? {} : { opacity: [0.6, 1], y: [16, 0] },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: 0.48 },
  };
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState('top'),
    [filter, setFilter] = useState('All'),
    [hash, setHash] = useState('');
  const dlg = useRef<HTMLDialogElement>(null);
  const lastScroll = useRef(0);
  const study = studies.find((s) => hash === '#project/' + s.id);
  function openTerminal() {
    setMenu(false);
    if (!dlg.current?.open) dlg.current?.showModal();
    dlg.current?.querySelector('input')?.focus();
  }
  useEffect(() => {
    const sync = () => {
      const h = location.hash;
      if (!h.startsWith('#project/')) lastScroll.current = 0;
      setHash(h);
      setMenu(false);
      dlg.current?.close();
      if (h.startsWith('#project/')) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        requestAnimationFrame(() =>
          document.getElementById('case-title')?.focus({ preventScroll: true }),
        );
      } else if (h)
        requestAnimationFrame(() =>
          document.getElementById(h.slice(1))?.scrollIntoView(),
        );
    };
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openTerminal();
      }
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) {
        if (document.querySelector('header [aria-expanded=true]')) {
          setMenu(false);
        } else if (location.hash.startsWith('#project/'))
          location.hash = 'work';
      }
    }
    const close = (e: Event) => {
      if (!(e.target as Element)?.closest?.('header')) {
        setMenu(false);
      }
    };
    try {
      setLight(localStorage.getItem('anmol-portfolio-theme') === 'light');
      setPaused(localStorage.getItem('anmol-motion') === 'paused');
    } catch {}
    sync();
    window.addEventListener('hashchange', sync);
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', close);
    return () => {
      window.removeEventListener('hashchange', sync);
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', close);
    };
  }, []);
  useEffect(() => {
    document.title = study
      ? study.title + ' | Anmol Sharma'
      : 'Anmol Sharma — Cybersecurity Researcher';
    if (study) return;
    const update = () => {
      let id = 'top';
      for (const [key] of [...nav, ['contact']]) {
        if (
          (document.getElementById(key)?.getBoundingClientRect().top ?? 999) <=
          150
        )
          id = key;
      }
      setActive(id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [study]);
  function pause() {
    try {
      localStorage.setItem('anmol-motion', paused ? 'active' : 'paused');
    } catch {}
    setPaused(!paused);
  }
  return (
    <MotionPausedContext.Provider value={reduce}>
      <MotionConfig reducedMotion={reduce ? 'always' : 'never'}>
        <div className={'site ' + (reduce ? 'still' : '')}>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <header>
            <motion.div
              className="reading-line"
              style={{ scaleX: scrollYProgress }}
            />
            <div
              className="shell bar"
              onClick={(e) => {
                if ((e.target as Element).closest('a')) {
                  setMenu(false);
                  lastScroll.current = 0;
                }
              }}
            >
              <Brand />
              <nav className={menu ? 'open' : ''} aria-label="Main">
                {nav.map(([id, label]) => (
                  <a
                    key={id}
                    aria-current={
                      id === (study ? 'work' : active) ? 'location' : undefined
                    }
                    href={'#' + id}
                  >
                    {label}
                  </a>
                ))}
                <a className="mob" href="#contact">
                  Contact
                </a>
              </nav>
              <div className="tools">
                <button
                  aria-label={
                    light ? 'Switch to dark mode' : 'Switch to light mode'
                  }
                  className="icon"
                  onClick={toggleMode}
                >
                  {light ? <Moon /> : <Sun />}
                </button>
                {!systemReduced && (
                  <button
                    className="icon pause"
                    title={paused ? 'Play motion' : 'Pause motion'}
                    aria-label={paused ? 'Play motion' : 'Pause motion'}
                    onClick={pause}
                  >
                    {paused ? <Play /> : <Pause />}
                  </button>
                )}
                <button
                  aria-label="Open terminal and search"
                  aria-haspopup="dialog"
                  aria-keyshortcuts="Control+K Meta+K"
                  className="terminal-key"
                  title="Terminal and search (Ctrl or ⌘ + K)"
                  onClick={openTerminal}
                >
                  <Terminal size={17} />
                  <span>Terminal</span>
                </button>
                <a href="#contact" className="button small">
                  <Mail />
                  Contact
                </a>
                <button
                  className="icon mob"
                  aria-label="Navigation"
                  aria-expanded={menu}
                  onClick={() => {
                    setMenu(!menu);
                  }}
                >
                  {menu ? <X /> : <Menu />}
                </button>
              </div>
            </div>
          </header>
          <main id="main">
            {study ? (
              <StudyPage
                key={study.id}
                study={study}
                back={() => {
                  if (lastScroll.current) {
                    const old = lastScroll.current;
                    lastScroll.current = 0;
                    history.replaceState(null, '', '#work');
                    setHash('#work');
                    requestAnimationFrame(() => {
                      window.scrollTo({ top: old, behavior: 'instant' });
                      document
                        .getElementById('card-' + study.id)
                        ?.focus({ preventScroll: true });
                    });
                  } else location.hash = 'work';
                }}
              />
            ) : (
              <>
                <section id="top" className="intro">
                  <Aurora />
                  <div className="shell hero">
                    <div className="copy">
                      <div className="byline">
                        <div className="available">
                          <i />
                          Open to work
                        </div>
                        <span>
                          <MapPin />
                          Kitchener, Ontario
                        </span>
                      </div>
                      <h1>
                        <ShinyText
                          text="Anmol"
                          color={light ? '#131833' : '#f5f6ff'}
                          shineColor={light ? '#514ad9' : '#83e7ff'}
                          disabled={reduce}
                          speed={1.1}
                          trigger="hover"
                        />{' '}
                        <span className="surname">Sharma</span>
                      </h1>
                      <p className="title">Cybersecurity Researcher</p>
                      <p className="bio">
                        At <b>eSentire Labs</b> and the{' '}
                        <b>University of Guelph</b>, I helped build
                        VulnX-Scanner to compare security findings from AI
                        models and static analysis tools.
                      </p>
                      <div className="actions">
                        <a className="button primary" href="#work">
                          View projects <ArrowDownRight />
                        </a>
                        <a className="button" href={cv} download>
                          <Download />
                          Download résumé
                        </a>
                      </div>
                      <Socials />
                    </div>
                    <Fingerprint />
                  </div>
                </section>
                <section id="work" className="shell block">
                  <div className="sectionhead">
                    <h2>Selected projects</h2>
                    <div className="filters" aria-label="Filter projects">
                      {filters.map((f) => (
                        <button
                          aria-pressed={filter === f}
                          key={f}
                          onClick={() => setFilter(f)}
                        >
                          {filter === f && (
                            <motion.span
                              layoutId="selection"
                              transition={{ duration: reduce ? 0 : 0.25 }}
                            />
                          )}
                          <b>{f}</b>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="projects">
                    {studies
                      .filter((s) => filter === 'All' || s.category === filter)
                      .map((s) => (
                        <motion.a
                          layout="position"
                          initial={false}
                          whileHover={reduce ? {} : { y: -5 }}
                          transition={{ duration: 0.25 }}
                          key={s.id}
                          id={'card-' + s.id}
                          href={'#project/' + s.id}
                          className="project"
                          onClick={() => {
                            lastScroll.current = window.scrollY;
                          }}
                        >
                          <SpotlightCard
                            className="surface"
                            spotlightColor={light ? '#6354d1' : '#68cfff'}
                            theme={light ? 'light' : 'dark'}
                            borderGlow={reduce ? 0 : 1}
                            intensity={reduce ? 0 : 0.19}
                            proximity={0}
                            flare={!reduce}
                            spotlightSize={300}
                          >
                            <Artwork id={s.id} />
                            <ArrowUpRight className="jump" aria-hidden />
                            <div className="info">
                              <small>{s.caption}</small>
                              <h3>{s.title}</h3>
                              <p>{s.summary}</p>
                              <div className="tags">
                                {s.tags.map((t) => (
                                  <span key={t}>{t}</span>
                                ))}
                              </div>
                            </div>
                          </SpotlightCard>
                        </motion.a>
                      ))}
                  </div>
                </section>
                <section id="journey" className="block shell ruled">
                  <h2>
                    Experience<span>.</span>
                  </h2>
                  {experience.map((job, i) => (
                    <motion.article
                      {...entrance}
                      key={job.role}
                      className="job"
                    >
                      <div>
                        <small>{job.date}</small>
                        <h3>{job.role}</h3>
                        <div className="firm">{job.organization}</div>
                      </div>
                      <div>
                        <p>{job.description}</p>
                        <a
                          className="textlink"
                          href={i ? profile.github : '#project/ai'}
                        >
                          {i ? 'GitHub profile' : 'Explore the research'}
                        </a>
                      </div>
                    </motion.article>
                  ))}
                </section>
                <section id="expertise" className="block shell ruled">
                  <h2>
                    Technical skills<span>.</span>
                  </h2>
                  <div className="skills">
                    {expertise.map((area, i) => {
                      const Icon = [ScanEye, Cpu, CodeXml][i];
                      return (
                        <motion.article {...entrance} key={area.id}>
                          <Icon />
                          <h3>{area.label}</h3>
                          <p>{area.description}</p>
                          <div className="tags">
                            {area.groups
                              .flatMap((g) => g.tools)
                              .map((tool) => (
                                <span key={tool}>{tool}</span>
                              ))}
                          </div>
                          <a
                            className="textlink"
                            href={'#project/' + ['slidetrap', 'apt', 'ai'][i]}
                          >
                            View related project
                          </a>
                        </motion.article>
                      );
                    })}
                  </div>
                </section>
                <motion.section
                  {...entrance}
                  id="about"
                  className="block shell ruled about"
                >
                  <div>
                    <h2>
                      About me<span>.</span>
                    </h2>
                    <p>
                      I’m Anmol, a cybersecurity researcher based in Kitchener,
                      Ontario. I like investigating the gap between what a
                      security tool reports and what actually happened.
                    </p>
                    <p>
                      I’ve compared honeypot logs with files on a lab machine
                      and checked scanner findings against known bugs. I’m
                      looking for roles in security operations, application
                      security and threat intelligence.
                    </p>
                  </div>
                  <div>
                    {education.map((ed) => (
                      <article key={ed.date}>
                        <GraduationCap />
                        <div>
                          <small>{ed.date}</small>
                          <h3>{ed.title}</h3>
                          <p>{ed.institution}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </motion.section>
              </>
            )}
          </main>
          <footer id="contact">
            <div className="shell">
              <div className="end">
                <h2>
                  Get in touch<span>.</span>
                </h2>
                <div>
                  <a href={'mailto:' + profile.email}>{profile.email}</a>
                  <CopyEmail />
                </div>
              </div>
              <div className="foot">
                <Brand />
                <Socials />
              </div>
            </div>
          </footer>
          <PortfolioTerminal dialog={dlg} onProjects={() => setFilter('All')} />
        </div>
      </MotionConfig>
    </MotionPausedContext.Provider>
  );
}
