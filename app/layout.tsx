import '@/styles/globals.scss';
import Script from 'next/script';
import Header from '@/components/layout/layout/header/Header';
import Footer from '@/components/layout/layout/Footer';
import Providers from '@/components/progressBar';
import config from '@/content/config.json';

export const metadata = {
  icons: {
    icon: '/favicon.ico',
  },
  applicationName: 'Portfolio Jan-Willem van Bremen',
  title: config.siteTitle,
  description: config.siteDescription,
};

function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-pt-[6em]">
      <Script strategy="lazyOnload" src="https://identity.netlify.com/v1/netlify-identity-widget.js" />
      <body>
        <div id="app" className="flex min-h-screen flex-col">
          <Header />
          <main id="content" className="flex grow flex-col">
            {children}
          </main>
          <Footer />
          <Providers />
        </div>
      </body>
    </html>
  );
}

export default RootLayout;
