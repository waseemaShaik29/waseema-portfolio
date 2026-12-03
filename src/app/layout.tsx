import type { Metadata } from 'next';
import './globals.css';

const description = 'Waseema Shaik is a frontend developer with 5 years of experience in React.js, TypeScript, Redux, GraphQL, REST API integration, reusable UI architecture and frontend performance.';

export const metadata: Metadata = {
  title: 'Waseema Shaik | Frontend Developer',
  description,
  applicationName: 'Waseema Shaik Portfolio',
  keywords: ['Waseema Shaik', 'Frontend Developer', 'React.js', 'TypeScript', 'Redux Toolkit', 'GraphQL', 'REST APIs', 'Frontend Architecture'],
  authors: [{ name: 'Waseema Shaik' }],
  creator: 'Waseema Shaik',
  openGraph: {
    title: 'Waseema Shaik | Frontend Developer',
    description: 'Building scalable, accessible and high-performance web experiences.',
    type: 'website',
    siteName: 'Waseema Shaik Portfolio',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'Waseema Shaik — Frontend Developer' }],
  },
  twitter: {
    card: 'summary',
    title: 'Waseema Shaik | Frontend Developer',
    description: 'React.js · TypeScript · GraphQL · Frontend Architecture',
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Waseema Shaik',
  jobTitle: 'Frontend Developer',
  email: 'mailto:waseemashaik094@gmail.com',
  sameAs: ['https://linkedin.com/in/waseemashaik29'],
  knowsAbout: ['React.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'GraphQL', 'REST APIs', 'Frontend Architecture', 'Web Accessibility'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    {children}
  </body></html>;
}
