import { EMAIL, GITHUB_LINK, LINKEDIN_LINK, RESUME_LINK } from "@/data/links";

const LINKS = [
  { name: "Résumé", href: RESUME_LINK },
  { name: "LinkedIn", href: LINKEDIN_LINK },
  { name: "GitHub", href: GITHUB_LINK },
];

const Footer = () => {
  return (
    <footer id="contact" className="px-gutter pb-12 pt-24 lg:pt-40">
      <a
        href={`mailto:${EMAIL}`}
        className="link inline-block py-1.5 text-[clamp(17px,5.6vw,36px)] font-semibold leading-tight tracking-tight md:text-[clamp(32px,4.1vw,56px)]"
      >
        {EMAIL}
      </a>
      <ul className="mt-4 flex flex-wrap gap-x-7">
        {LINKS.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-block py-2.5"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
