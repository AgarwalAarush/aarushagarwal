import Head from 'next/head';
import Link from 'next/link';
import NotesHeader from '../../components/portfolio/NotesHeader';
import { getAllNotesMeta } from '../../lib/notes';
import NotesNoCache from '../../components/NotesNoCache';

export async function getStaticProps() {
  return {
    props: {
      notes: getAllNotesMeta(),
    },
  };
}

export default function NotesIndex({ notes }) {
  return (
    <main className="caseStudy notes">
      <NotesNoCache />
      <Head>
        <title>Notes | Aarush Agarwal</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <NotesHeader />
      <h1>Notes</h1>
      <ul className="noteIndex">
        {notes.map(note => (
          <li key={note.slug}>
            <Link href={'/notes/'+note.slug} prefetch={false} data-cue="open">{note.title}</Link>
            <p>{note.hasContent ? note.excerpt : 'Draft'}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
