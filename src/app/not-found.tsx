import Link from 'next/link';

export default function NotFound() {
  return <main className="not-found">
    <p className="eyebrow">404 / PAGE NOT FOUND</p>
    <h1>This page took<br/><em>a different route.</em></h1>
    <p>The page you’re looking for may have moved or may no longer exist.</p>
    <Link className="button primary" href="/">Back to homepage <span aria-hidden="true">↗</span></Link>
  </main>;
}
