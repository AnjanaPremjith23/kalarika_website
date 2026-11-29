import Link from 'next/link';
export default function NotFound() {
  return <section className="section"><div className="wrap stack gap-20 center" style={{ alignItems: 'center' }}><h1 className="h1">Page not found</h1><p className="intro">The page you are looking for has moved or does not exist.</p><Link className="btn" href="/">Back to home</Link></div></section>;
}
