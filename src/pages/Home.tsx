import { useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import AccessGateDrawing from '../components/AccessGateDrawing';
import BottlingLine from '../components/BottlingLine';
import LensDrawing from '../components/LensDrawing';
import Projects from '../components/Projects';
import RollingWord from '../components/RollingWord';
import TopBar from '../components/TopBar';
import { coursework, experience, rollingWords, skillGroups } from '../data';
import ScrollEffects from '../motion/ScrollEffects';
import SignalWire from '../motion/SignalWire';

const contacts = [
  { icon: <FaEnvelope />, label: 'Email', value: 'isaacwanogho@gmail.com', href: 'mailto:isaacwanogho@gmail.com' },
  { icon: <FaPhoneAlt />, label: 'Phone', value: '+234 901 264 7010', href: 'tel:+2349012647010' },
  { icon: <FaWhatsapp />, label: 'WhatsApp', value: 'Send a message', href: 'https://wa.me/2349012647010' },
  { icon: <FaLinkedinIn />, label: 'LinkedIn', value: 'Isaac Wanogho', href: 'https://www.linkedin.com/in/isaac-wanogho-714b46265' },
  { icon: <FaGithub />, label: 'GitHub', value: 'Efewajo', href: 'https://github.com/Efewajo' },
  { icon: <FaInstagram />, label: 'Flex Media', value: '@flexmedia03', href: 'https://instagram.com/flexmedia03' },
];

const headline = ['I make machines,', 'circuits and code', 'work together.'];

/** Content column. The left padding leaves room for the wire. */
const column = 'mx-auto w-full max-w-[82rem] pl-12 pr-5 sm:pl-20 sm:pr-8';

function Title({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <span data-node="" aria-hidden="true" className="node absolute -left-[33px] top-2.5 z-20 size-3.5 rounded-full border-2 border-current bg-paper sm:-left-[54px] sm:top-3 lg:top-5" />
      <h2 data-reveal="title" className="overflow-hidden pb-[0.12em]"><span className="block">{children}</span></h2>
    </div>
  );
}

export default function HomePage() {
  // Scroll to the section when the page is opened at a link such as #projects
  useEffect(() => {
    const id = window.location.hash.replace(/^#\/?/, '');
    if (!id) return;
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    scroll();
    // Text reflows when the web fonts arrive, so line the section up again
    document.fonts.ready.then(scroll);
  }, []);

  return (
    <div id="top" className="font-sans">
      <TopBar />
      <main>
        <div className="mx-auto grid w-full max-w-[82rem] items-center gap-x-10 gap-y-12 px-5 pb-16 pt-28 sm:px-8 lg:min-h-[min(100svh,54rem)] lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h1 className="text-[clamp(1.6rem,8.6vw,4.5rem)] leading-[0.98] tracking-[-0.035em] lg:text-[clamp(2.25rem,4vw,3.5rem)]">
              {headline.map((line, i) => (
                <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.18em]">
                  <span className="headline-line block" style={{ '--i': i } as CSSProperties}>{line} </span>
                </span>
              ))}
            </h1>
            <div data-reveal="rise" className="mt-6 text-xl leading-snug text-ink-soft sm:text-2xl">
              <p className="text-balance">Mechatronics Engineering undergraduate working on</p>
              <div className="font-medium"><RollingWord words={rollingWords} /></div>
            </div>
            <div data-reveal="rise" className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-solid">Contact me</a>
              <a href="#projects" className="btn btn-line">See projects</a>
            </div>
          </div>
          <AccessGateDrawing />
        </div>

        <div className="relative">
          <SignalWire />

          <div className="bg-sheet">
            <p data-reveal="rise" className={`${column} py-16 text-2xl font-light leading-snug sm:py-24 sm:text-4xl sm:leading-snug`}>
              I study at Bowen University and have 2–3 years of prior experience as an industrial and automation engineer. I also founded Flex Media, a photography and videography brand.
            </p>
          </div>

          <div className="on-ink overflow-hidden bg-night text-white">
            <section id="experience" className={`${column} pb-14 pt-20 sm:pt-28`}>
              <Title>Experience</Title>
              <ol className="mt-10">
                {experience.map(({ role, org, place, points }) => (
                  <li key={role} data-reveal="rise" className="grid gap-x-12 gap-y-3 border-t border-white/25 py-8 md:grid-cols-[1fr_1.4fr]">
                    <div>
                      <h3 className="text-2xl">{role}</h3>
                      {org && <p className="mt-2 font-medium">{org}</p>}
                      {place && <p className="text-line">{place}</p>}
                    </div>
                    <ul className="max-w-[60ch] space-y-2 text-lg">
                      {points.map(point => <li key={point}>{point}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
            <div className="relative z-20 bg-night pb-16"><BottlingLine /></div>
          </div>

          <section id="projects" className={`${column} py-20 sm:py-28`}>
            <Title>Projects</Title>
            <div className="mt-8"><Projects /></div>
          </section>

          <div className="on-ink overflow-hidden bg-night text-white">
            <section id="flex-media" className={`${column} grid items-center gap-12 py-20 sm:py-28 md:grid-cols-[1.2fr_1fr]`}>
              <div>
                <Title>Flex Media</Title>
                <p data-reveal="rise" className="mt-6 max-w-[46ch] text-xl leading-relaxed">
                  My photography and videography brand, covering events, portraits and client reels since 2023.
                </p>
                <p data-reveal="rise" className="mt-4 max-w-[52ch] text-line">
                  I edit in Premiere Pro, grade in DaVinci Resolve and build After Effects automation scripts for logo reveals and vertical ads.
                </p>
                <div data-reveal="rise" className="mt-8">
                  <a href="https://flex-media-nine.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-light">Visit Flex Media</a>
                </div>
              </div>
              <div className="mx-auto w-full max-w-72 md:max-w-none"><LensDrawing /></div>
            </section>
          </div>

          <div className="bg-sheet">
            <section id="skills" className={`${column} py-20 sm:py-28`}>
              <Title>Skills</Title>
              <dl className="mt-10">
                {skillGroups.map(([title, items]) => (
                  <div key={title} data-reveal="rise" className="grid gap-x-12 gap-y-3 border-t border-line py-6 md:grid-cols-[1fr_2fr]">
                    <dt className="text-lg font-medium">{title}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {items.map(item => (
                          <li key={item} className="rounded-full bg-paper px-4 py-1.5 text-[0.9375rem] transition-colors duration-300 hover:bg-ink hover:text-white">{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <section id="education" className={`${column} py-20 sm:py-28`}>
            <Title>Education</Title>
            <div className="mt-8 grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
              <div data-reveal="rise">
                <h3 className="text-2xl">B.Eng. Mechatronics Engineering</h3>
                <p className="mt-1 text-ink-soft">Bowen University, Iwo</p>
                <p className="mt-6 font-medium">Coursework</p>
                <ul className="mt-2 grid gap-x-10 border-t border-line sm:grid-cols-2">
                  {coursework.map(course => <li key={course} className="border-b border-line py-2">{course}</li>)}
                </ul>
              </div>
              <div className="space-y-8">
                <div data-reveal="rise">
                  <h3 className="text-xl">Courses</h3>
                  <p className="mt-2">DataCamp: supervised machine learning with scikit-learn; Python and NumPy fundamentals.</p>
                </div>
                <div data-reveal="rise">
                  <h3 className="text-xl">Leadership and activities</h3>
                  <p className="mt-2">Lead Photographer, Bowen University Publicity Unit.</p>
                  <p className="mt-2">Took part in structured 30-day Flutter challenges with GDG on Campus Bowen University.</p>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className={`${column} scroll-mt-10 pb-20 pt-10 sm:pb-28`}>
            <div className="relative">
              <span data-node="" aria-hidden="true" className="node absolute -left-[33px] top-2.5 z-20 size-3.5 rounded-full border-2 border-current bg-paper sm:-left-[54px] sm:top-4" />
              <h2 data-reveal="rise" className="max-w-[24ch] !font-sans !text-[clamp(1.75rem,3.4vw,2.75rem)] !font-light !leading-tight">
                Have a role, a project or a shoot in mind? I’d like to hear about it.
              </h2>
            </div>
            <div data-reveal="rise" className="mt-8">
              <a href="mailto:isaacwanogho@gmail.com" className="btn btn-solid">Send me an email</a>
            </div>
          </section>
        </div>
      </main>

      {/* The wire turns the corner here, runs along the line and switches the icons on */}
      <footer className="mx-auto w-full max-w-[82rem] px-5 sm:px-8">
        <div data-node="" className="wire-end relative border-t-2 border-line">
          <span aria-hidden="true" className="wire-run absolute -top-[3px] left-0 h-1 w-full bg-signal" />
          <ul className="grid gap-x-6 gap-y-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map(({ icon, label, value, href }, i) => (
              <li key={label}>
                <a
                  href={href}
                  className="group flex items-center gap-3 rounded-full"
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <span style={{ '--i': i } as CSSProperties} className="wire-icon grid size-11 flex-none place-items-center rounded-full">{icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-ink-soft">{label}</span>
                    <span className="block truncate text-[0.9375rem] transition-colors duration-300 group-hover:text-mark">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line py-6 text-sm text-ink-soft">
          <p>&copy; {new Date().getFullYear()} Isaac Onodjaefe-Wanogho</p>
          <p>Port Harcourt, Nigeria</p>
        </div>
      </footer>
      <ScrollEffects />
    </div>
  );
}
