import Layout from '@/components/Layout/Layout';
import '@/app/globals.css';

export const metadata = {
  title: 'Portal de Viagens',
  description: 'Seu portal para os melhores destinos do mundo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
