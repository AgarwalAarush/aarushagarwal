import '../styles/globals.css';
import '../styles/portfolio.css';
import '../styles/notebook.css';
import { ThemeProvider } from 'next-themes';
import { WorkHistory } from '../components/portfolio/WorkHistory';
import { Preferences } from '../components/portfolio/Preferences';
import Selection from '../components/portfolio/Selection';

export default function MyApp({ Component, pageProps, router }) {
  const notebook = router.pathname.startsWith('/notebook');
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <Preferences>
        <WorkHistory base={notebook ? '/notebook' : ''}>
          <div className={notebook ? 'portfolio notebook' : 'portfolio'}>
            <Component key={router.query.id ?? router.query.slug} {...pageProps} />
            <Selection />
          </div>
        </WorkHistory>
      </Preferences>
    </ThemeProvider>
  );
}
