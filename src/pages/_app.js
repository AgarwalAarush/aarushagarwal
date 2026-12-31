import { WorkHistory } from '../components/portfolio/WorkHistory';
import { Preferences } from '../components/portfolio/Preferences';
import '../styles/globals.css';
import '../styles/portfolio.css';
import { ThemeProvider } from 'next-themes';
import Selection from '../components/portfolio/Selection';
import Layout from '../components/Layout';

export default function MyApp({ Component, pageProps, router }) {
  const portfolio = ['/', '/projects/[id]'].includes(router.pathname);
  const page = <Component key={router.query.id} {...pageProps} />;

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {portfolio ? <Preferences><WorkHistory><div className="portfolio">{page}<Selection /></div></WorkHistory></Preferences> : <Layout>{page}</Layout>}
    </ThemeProvider>
  );
}
