import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div>
      <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
        <Link href="/" style={{ marginRight: '15px' }}>Home</Link>
        <Link href="/about" style={{ marginRight: '15px' }}>About</Link>
        <Link href="/projects" style={{ marginRight: '15px' }}>Projects</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <main style={{ padding: '20px' }}>{children}</main>
    </div>
  );
}
