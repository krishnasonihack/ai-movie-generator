import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lumina — AI Movie Studio',
  description: 'Create cinematic 3D stories with AI',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
