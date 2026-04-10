import type { Metadata } from 'next';
import { JetBrains_Mono, Sora } from 'next/font/google';
import './globals.css';

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Sávio Palácio Fontes | Fontes Dev',
  description:
    'A Fontes Dev tem o foco em resolver problemas reais de pessoas reais, utilizando a tecnologia como ferramenta para criar soluções inovadoras e impactantes.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='pt-BR'
      className={`${sora.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  );
}
