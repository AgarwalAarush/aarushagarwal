import Link from 'next/link';
import { Controls } from './Preferences';

export default function NotesHeader({ detail = false }) {
  return (
    <header className="notesTop">
      <Link href={detail ? '/notes' : '/'} prefetch={false} data-cue="close">
        ← {detail ? 'Notes' : 'Aarush Agarwal'}
      </Link>
      <Controls />
    </header>
  );
}
