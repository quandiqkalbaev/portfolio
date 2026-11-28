import Icon from '../Icon';
import { profile, socials } from '../data';
import { useTyping } from '../hooks';

export type Section = { id: string; label: string };

export default function Sidebar({ sections, active }: { sections: Section[]; active: string }) {
  const typed = useTyping(profile.roles);

  return (
    <header className="side">
      <div>
        <p className="prompt">~/quandiq $ whoami</p>
        <h1 className="name">{profile.name}</h1>
        <h2 className="role">
          <span className="typed">{typed}</span>
          <span className="caret" aria-hidden>▍</span>
        </h2>
        <p className="tagline">{profile.tagline}</p>

        <nav className="nav" aria-label="Sections">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
                  <span className="line" />
                  <span className="label">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="socials">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
              <Icon name={s.icon} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
