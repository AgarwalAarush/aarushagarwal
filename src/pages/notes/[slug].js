import Head from 'next/head';
import Image from 'next/image';
import NotesHeader from '../../components/portfolio/NotesHeader';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeSlug from 'rehype-slug';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import MarkdownOutline from '../../components/MarkdownOutline';
import { extractHeadings } from '../../lib/markdownOutline';
import { getNoteBySlug, getNoteSlugs } from '../../lib/notes';
import { getAssetUrl } from '../../lib/assets';
import NotesNoCache from '../../components/NotesNoCache';

export async function getStaticPaths() {
  const slugs = getNoteSlugs();

  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const note = getNoteBySlug(params.slug);

  if (!note) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      note: {
        ...note,
        headings: extractHeadings(note.content),
      },
    },
  };
}

export default function NotePage({ note }) {
  return (
    <main className="caseStudy notes">
      <NotesNoCache />
      <Head>
        <title>{note.title + ' | Aarush Agarwal'}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <NotesHeader detail />
      <h1>{note.title}</h1>
      {note.headings.length > 0 && (
        <details className="noteContents">
          <summary>On this page</summary>
          <MarkdownOutline headings={note.headings} />
        </details>
      )}
      {!note.content.trim() ? <p>This note is still a draft.</p> : (
        <article>
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeSlug, rehypeKatex]}
            components={{
              img({ src, alt, title }) {
                if (!src) return null;
                return <Image src={getAssetUrl(src)} alt={alt || ''} title={title}
                  width={800} height={450} unoptimized />;
              },
              table({ children }) {
                return <div className="tableScroll" tabIndex={0}><table>{children}</table></div>;
              },
            }}
          >
            {note.content}
          </ReactMarkdown>
        </article>
      )}
    </main>
  );
}
