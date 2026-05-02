import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Neon Gyaru Producer',
  description: 'AIギャルVTuber育成ゲーム'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
