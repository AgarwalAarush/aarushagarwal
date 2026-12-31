import NotesHeader from '../components/portfolio/NotesHeader';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

function getSafeNextPath(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
    ? value
    : '/notes';
}

export default function NotesAccess() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nextPath = getSafeNextPath(router.query.next);

  useEffect(() => {
    if (router.query.logout !== '1') return;

    fetch('/api/notes-access', { method: 'DELETE' }).finally(() => {
      router.replace('/notes-access');
    });
  }, [router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/notes-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || 'Unable to unlock Notes.');
        return;
      }

      await router.replace(nextPath);
    } catch {
      setError('Unable to unlock Notes. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="caseStudy notes">
      <Head>
        <title>Notes Access | Aarush Agarwal</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <NotesHeader />
      <h1>Private notes</h1>
      <form onSubmit={handleSubmit} className="notesLogin">
        <label htmlFor="notes-password">Password</label>
        <input id="notes-password" type="password" autoComplete="current-password"
          value={password} onChange={event => setPassword(event.target.value)} required />
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Checking…' : 'Unlock notes'}</button>
      </form>
    </main>
  );
}
