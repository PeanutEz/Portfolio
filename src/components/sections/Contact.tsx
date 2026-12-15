import Reveal from "@/components/Reveal";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { Seal } from "@/components/Ornaments";
import { getContact } from "@/lib/contact";

export default function Contact() {
  const { email, github, linkedin } = getContact();
  return (
    <section
      className="contact-section shell"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <Reveal className="letter">
        <span className="chapter-mark" lang="zh" aria-hidden="true">
          伍
        </span>
        <p className="section-kicker">Let’s talk</p>
        <h2 className="contact-heading" id="contact-heading">
          Have something in mind?
        </h2>
        <p className="contact-copy">
          Maybe you need another pair of hands on the backend, or you just want
          to swap notes about APIs and databases. Either way, a short hello is a
          perfectly good place to start.
        </p>
        <div className="contact-links">
          {email ? (
            <a className="button primary" href={`mailto:${email}`}>
              <EnvelopeSimpleIcon size={18} />
              {email}
            </a>
          ) : (
            <span className="contact-placeholder">
              <EnvelopeSimpleIcon size={19} />
              Contact details are on their way.
            </span>
          )}
          {github && (
            <a
              className="social-link"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Luke on GitHub"
            >
              <GithubLogoIcon size={22} />
            </a>
          )}
          {linkedin && (
            <a
              className="social-link"
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Luke on LinkedIn"
            >
              <LinkedinLogoIcon size={22} />
            </a>
          )}
        </div>
        <p className="letter-signoff">
          Thanks for reading this far.
          <span className="signature">Luke</span>
          <Seal className="letter-seal" />
        </p>
      </Reveal>
    </section>
  );
}
