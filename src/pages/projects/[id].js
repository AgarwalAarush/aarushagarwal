import Head from 'next/head';
import Image from 'next/image';
import { Children } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { loadProjects } from '../../lib/portfolio';
import { getAssetUrl } from '../../lib/assets';
import Gallery, { CloseWork } from '../../components/portfolio/Gallery';
import { Sources } from '../../components/portfolio/Visual';

const embeds = {
  'fastgraph-pca-embed': ['/api/fastgraph-diagram?kind=pca', 'Interactive PCA projection and spatial binning', 570],
  'fastgraph-binstepper-embed': ['/api/fastgraph-diagram?kind=binstepper', 'Expanding search shells and stopping bound', 610],
  'circuit-embed': ['/api/circuit-diagram', 'AutoReflex hardware circuit diagram', 560],
  'software-embed': ['/api/software-diagram', 'AutoReflex software architecture', 420],
  'abyss-embed': ['/api/abyss-diagram', 'Abyss system architecture', 730],
  'abyss-dataflow-embed': ['/api/abyss-dataflow', 'Abyss data flow', 610],
  'abyss-infra-embed': ['/api/abyss-infra-diagram', 'Abyss infrastructure', 605],
};

function Preformatted({ children }) {
  const code = Children.toArray(children)[0];
  const kind = code?.props?.className?.replace(/^language-/, '');
  if (!Object.hasOwn(embeds,kind)) return <pre tabIndex={0}>{children}</pre>;
  const [src,title,height] = embeds[kind];
  return (
    <figure className="interactiveFigure">
      <iframe loading="lazy" src={src} height={height} title={title} />
      <figcaption><a href={src} target="_blank" rel="noopener noreferrer">Open diagram ↗</a></figcaption>
    </figure>
  );
}

export default function ProjectPage({ project }) {
  const { id,title,headline,links,summary,content } = project;
  return (
    <main className="workPage">
      <Head>
        <title>{title + " — Aarush Agarwal"}</title>
        <meta name="description" content={summary} />
      </Head>
      <CloseWork project={project} />
      <Gallery key={id} project={project} />
      <article className="caseStudy" id="article">
        <h1>{headline}</h1>
        <div className="byline">Aarush Agarwal</div>
        {links.length > 0 && <div className="sourceLinks"><Sources links={links}/></div>}
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={{
          pre: Preformatted,
          table({ children }) {
            return <div className="tableScroll" tabIndex={0}><table>{children}</table></div>;
          },
          img({ src,alt,title }) {
            if (!src) return null;
            const file = /^(https?:|\/|data:)/.test(src) ? src : '/images/projects/'+id+'/'+src;
            const media = getAssetUrl(file);
            if (/\.(mp4|webm|ogg)$/i.test(media)) {
              return <video src={media} aria-label={alt} playsInline controls muted preload="metadata"/>;
            }
            return <Image title={title} alt={alt || ''} width={1600} height={900} src={media} unoptimized />;
          },
        }}>{content}</ReactMarkdown>
        <CloseWork bottom project={project} />
      </article>
    </main>
  );
}

export function getStaticPaths() {
  return { paths: loadProjects().map(({id}) => ({params:{id}})), fallback:false };
}

export function getStaticProps({params}) {
  const project = loadProjects().find(item => item.id === params.id);
  return project ? { props:{project} } : { notFound:true };
}
