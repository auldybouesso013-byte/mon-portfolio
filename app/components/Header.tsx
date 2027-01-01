import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header({ href, label }: { href: string; label: string }) {
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="header wrap">
        <Link className="brand" href="/">Auldy Bantsimba</Link>
        <div className="row">
          <Link className="btn ghost" href={href}>{label}</Link>
          <ThemeToggle />
        </div>
      </header>
    </>
  );
}
