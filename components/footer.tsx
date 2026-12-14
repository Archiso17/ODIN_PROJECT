import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="footer__note">Hand-written HTML and CSS. No template, no tracking.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
