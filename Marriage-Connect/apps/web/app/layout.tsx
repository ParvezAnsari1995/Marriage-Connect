import './globals.css';
export const metadata = { title: 'Marriage Connect', description: 'Find your perfect life partner.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
