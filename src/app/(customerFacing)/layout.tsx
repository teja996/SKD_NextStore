// app/layout.tsx
import '../globals.css';
import { Nav } from './nav';
export const metadata = {
  title: 'Srikaram Designers',
  description: 'Shop the latest trends',
};

import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
