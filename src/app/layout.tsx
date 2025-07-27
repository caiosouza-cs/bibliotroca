import type { Metadata } from 'next';
import './globals.css';
import Menu from '@/components/menu';

export const metadata: Metadata = {
  title: 'Bibliotroca',
  description: 'Criado por ifba-seabra',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="pt-BR">
        <body className="bg-gray-50">
          <div className="pt-10">
            <Menu />
            {children}
          </div>
        </body>
      </html>
    </>
  );
}
