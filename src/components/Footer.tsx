import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowUp";

export default function Footer() {
  return (
    <footer className="footer shell">
      <p className="footer-note">
        © {new Date().getFullYear()} Luke (<span lang="zh">嘉乐</span>). Made
        with care and TypeScript.
      </p>
      <a href="#home" className="back-top">
        Back to the top <ArrowUpIcon size={15} />
      </a>
    </footer>
  );
}
