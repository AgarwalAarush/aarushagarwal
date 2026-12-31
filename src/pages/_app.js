import '../styles/globals.css';
import '../styles/portfolio.css';
import { ThemeProvider } from 'next-themes';
import { WorkHistory } from '../components/portfolio/WorkHistory';
import { Preferences } from '../components/portfolio/Preferences';
import Selection from '../components/portfolio/Selection';

export default function MyApp({ Component, pageProps, router }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <Preferences>
        <WorkHistory>
          <div className="portfolio">
            <Component key={router.query.id ?? router.query.slug} {...pageProps} />
            <Selection />
          </div>
        </WorkHistory>
      </Preferences>
    </ThemeProvider>
  );
}
