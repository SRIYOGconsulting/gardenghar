import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link href="/" className="btn">Go home</Link>
    </section>
  );
}
