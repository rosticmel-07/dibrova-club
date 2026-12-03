import { Forum, Commissioner } from 'next/font/google';
import './globals.css';
import { TripProvider } from './Trip';
import { Header, Footer } from './Chrome';
import Loader from './Loader';

const display = Forum({ subsets: ['latin', 'cyrillic'], weight: '400', variable: '--f-display', display: 'swap' });
const text = Commissioner({ subsets: ['latin', 'cyrillic'], weight: ['300', '400', '500', '600'], variable: '--f-text', display: 'swap' });

export const metadata = {
  title: 'Dibrova Club — котеджі й номери в дубовому гаю біля Фастова',
  description: 'Заміський комплекс біля Фастова, 70 км від Києва: котеджі й номери, сауна на дровах, ресторан. Світло є завжди — генератори.',
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#0b1118' };

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${display.variable} ${text.variable}`}>
      <body>
        <Loader />
        <TripProvider>
          <Header />
          {children}
          <Footer />
        </TripProvider>
      </body>
    </html>
  );
}
