import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import Signature from '../components/portfolio/Signature';
import { Controls } from '../components/portfolio/Preferences';
import NotebookFigures, { hasIllustration } from '../components/portfolio/NotebookFigures';
import { useRestoreWork, useWorkBase, WorkLink } from '../components/portfolio/WorkHistory';
import Visual, { Sources } from '../components/portfolio/Visual';
import { homepageProjects } from '../lib/portfolio';
import { getAssetUrl, getSiteOrigin } from '../lib/assets';

const siteOrigin = getSiteOrigin() || "https://www.aarushagarwal.dev";

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteOrigin}/#aarush-agarwal`,
  name: "Aarush Agarwal",
  url: siteOrigin,
  image: getAssetUrl("/images/profile-pic.jpeg"),
  sameAs: [
    "https://github.com/agarwalaarush",
    "https://www.linkedin.com/in/aarush-agarwal-2751a61b1/",
  ],
  subjectOf: {
    "@type": "CreativeWork",
    name: "Aarush Agarwal resume",
    url: `${siteOrigin}/documents/Resume%20-%20Aarush%20Agarwal.pdf`,
  },
  description:
    "Machine-learning engineer at Shopify and AI researcher at Carnegie Mellon University, graduating in December 2027.",
  memberOf: [
    {
      "@type": "Role",
      roleName: "Machine Learning Engineer Intern, Search Relevance",
      startDate: "2026-06",
      memberOf: {
        "@type": "Organization",
        name: "Shopify",
        url: "https://www.shopify.com/",
      },
    },
    {
      "@type": "Role",
      roleName:
        "B.S. student in Artificial Intelligence and Computer Science (expected graduation December 2027)",
      endDate: "2027-12",
      memberOf: {
        "@type": "CollegeOrUniversity",
        name: "Carnegie Mellon University",
        url: "https://www.cmu.edu/",
      },
    },
  ],
  knowsAbout: [
    "Search relevance",
    "Query rewriting",
    "Machine learning systems",
    "GPU systems",
    "Multimodal mixture-of-experts research",
  ],
};

function Entry({ work, expanded, toggle }) {
  const notebook = useWorkBase() === '/notebook';
  const { id, title, preview, subtitle, context, result, summary, bullets, links, brief } = work;
  const open = expanded === id;
  const showMedia = preview && !(notebook && ['FastGraph','FlashInfer'].includes(id));
  const detail = context || result;
  const target = 'preview-'+id;
  const trigger = {
    onClick: () => toggle(open ? null : id),
    'aria-expanded': open,
    'aria-controls': target,
    'data-cue': open ? 'close' : notebook ? 'article' : 'open',
  };

  return (
    <li className="workItem" id={'work-'+id}>
      <div className="workLine">
        {!notebook && <WorkLink id={id} origin={'title-'+id} expanded={expanded}>{title}</WorkLink>}
        <button {...trigger} aria-label={['Preview '+title, subtitle, detail].filter(Boolean).join(', ')}>
          {notebook && <span className="workTitle">{title}</span>}
          <span className="workInfo">
            <span>{subtitle}</span>
            {detail && <span className={context ? 'workContext' : 'workResult'}>{detail}</span>}
          </span>
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      </div>
      <div className="reveal" id={target} inert={!open} aria-hidden={!open}>
        <div>
          <div className="workDetail">
            {showMedia && (
              <WorkLink id={id} expanded={expanded} origin={'media-'+id} className="workThumb" aria-label={'Read '+title}>
                <Visual src={preview} title={title} preview active={open} />
              </WorkLink>
            )}
            <div>
              {bullets?.length ? (
                <ul className="workBullets">
                  {bullets.map(point => <li key={point}>{point}</li>)}
                </ul>
              ) : <p>{summary}</p>}
              {(!brief || links.length > 0) && (
                <div className="sourceLinks">
                  {!brief && (
                    <WorkLink id={id} origin={'read-'+id} expanded={expanded}>
                      {notebook ? 'Read article →' : showMedia ? 'Read' : 'Read the write-up →'}
                    </WorkLink>
                  )}
                  <Sources links={links.slice(0,3)} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Home({ projects }) {
  const notebook = useWorkBase() === '/notebook';
  const Organization = notebook ? 'span' : 'a';
  const headings = notebook
    ? { research: 'Experience', projects: 'Hackathons' }
    : { research: 'Selected work', projects: 'Built with friends' };
  const previous = useRestoreWork();
  const restored = previous?.expanded;
  const [expanded, setExpanded] = useState(restored);
  const [illustration, setIllustration] = useState(previous?.origin === 'illustration' ? previous.id : restored);
  const toggle = useCallback(id => {
    setExpanded(id);
    if (notebook && hasIllustration(id)) setIllustration(id);
  }, [notebook]);
  useEffect(() => {
    function revealHash() {
      const match = projects.find(work => '#work-' + work.id === window.location.hash);
      if (match) toggle(match.id);
    }
    if (restored === undefined) revealHash();
    window.addEventListener('hashchange', revealHash);
    return () => window.removeEventListener('hashchange', revealHash);
  }, [projects, restored, toggle]);
  return (
    <main className="profile">
      <Head>
        {notebook && <meta name="robots" content="noindex" />}
        <title>Aarush Agarwal — ML Systems &amp; Research</title>
        <meta name="description" content="Aarush Agarwal’s research at Carnegie Mellon, machine learning work at Shopify, GPU systems contributions and projects with friends." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }} />
      </Head>
      <header>
        <div className="profileTop">
          <Image priority unoptimized width={64} height={64} alt="Aarush Agarwal" src={getAssetUrl('/images/profile-pic.jpeg')} />
          <Controls />
        </div>
        <h1>Aarush Agarwal</h1>
        <p>ML Systems &amp; Research</p>
        <nav aria-label="Contact and profiles">
          <a href="/documents/Resume%20-%20Aarush%20Agarwal.pdf">Resume</a>
          <a href={personStructuredData.sameAs[1]}>LinkedIn</a>
          <a href={personStructuredData.sameAs[0]}>GitHub</a>
          <a href="mailto:aarusha@andrew.cmu.edu">Email</a>
        </nav>
      </header>
      <div className="bio">
        <p>
          I study AI at <Organization className={notebook ? 'org' : undefined} href={notebook ? undefined : 'https://www.cs.cmu.edu/'}>Carnegie Mellon</Organization>. In the <a href="https://www.cs.cmu.edu/~cxcscmu/">CXC group</a>,
          I research how language models can acquire new knowledge without forgetting what they already know.
        </p>
        <p>
          Previously, at <Organization className="org" href={notebook ? undefined : 'https://www.shopify.com/'}><Image unoptimized src="/generated/portfolio/shopify.svg" width={14} height={16} alt="" />Shopify</Organization>,
          I trained and deployed a language model that rewrites 500 million search queries a day.
          I also contribute to <a href="https://github.com/flashinfer-ai/flashinfer">FlashInfer</a> and <a href="https://github.com/sgl-project/sglang">SGLang</a>, making LLM inference faster.
        </p>
        <p>
          I’m the first author of <WorkLink id="FastGraph" origin="paper-link" expanded={expanded}>FastGraph</WorkLink>, a GPU algorithm we developed with <a className="org cern" href="https://home.cern/"><Image unoptimized src={getAssetUrl('/images/cern.png')} width={16} height={16} alt="" />CERN</a>{" "}
          that accelerates particle reconstruction by up to 16.2×.
        </p>
      </div>
      {notebook && <NotebookFigures expanded={expanded} selected={illustration} onSelect={setIllustration} />}
      {Object.entries(headings).map(([group, heading]) => (
        <section id={group} key={group}>
          <h2>{heading}</h2>
          {notebook && group === 'projects' && (
            <p className="hackIntro">A few sleep-deprived weekends with friends.</p>
          )}
          <ul>
            {projects.filter(item => item.group === group).map(item => (
              <Entry work={item} key={item.id} expanded={expanded} toggle={toggle} />
            ))}
          </ul>
        </section>
      ))}
      {notebook ? (
        <section id="outside" className="earlier">
          <h2>Outside of work</h2>
          <p>I play basketball. If you know a good pickup game in Pittsburgh, <a href="mailto:aarusha@andrew.cmu.edu">let me know</a>.</p>
        </section>
      ) : (
        <section id="experience" className="earlier">
          <h2>Previously</h2>
          <p>As a venture fellow at <a href="https://www.felicis.com/">Felicis</a>, I helped run VentureHacks at CMU.
            We brought 53 builders together for eight hours and ended the day with 20 demos.</p>
          <p>My first summer at Shopify, I worked on fraud detection. I cut training iteration time by 70% and improved buyer fraud detection accuracy by 3%.</p>
        </section>
      )}
      <footer>
        <a href="mailto:aarusha@andrew.cmu.edu">aarusha@andrew.cmu.edu</a>
        <Link href="/notes" prefetch={false}>Notes</Link>
        {notebook && <Signature />}
      </footer>
    </main>
  );
}

export function getStaticProps() {
  return { props: { projects: homepageProjects() } };
}
