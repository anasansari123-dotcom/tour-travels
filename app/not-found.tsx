import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container center narrow">
      <h1>Page not found</h1>
      <p className="muted">The page you are looking for has moved or no longer exists.</p>
      <Link href="/packages" className="btn btn-primary">Browse tour packages</Link>
    </section>
  );
}
