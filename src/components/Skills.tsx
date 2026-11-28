import Icon from '../Icon';
import { education, languages, profile, skills } from '../data';
import Pills from './Pills';

export default function Skills() {
  return (
    <section id="skills" aria-label="Skills">
      <h3 className="sticky-title">Skills</h3>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h4 className="mono">{g.group}</h4>
            <Pills items={g.items} />
          </div>
        ))}
      </div>

      <div className="extra">
        <div>
          <h4 className="mono">Education</h4>
          <p>
            {education.degree}
            <br />
            <span className="muted">
              {education.school} · {education.period}
            </span>
          </p>
        </div>
        <div>
          <h4 className="mono">Languages</h4>
          <p>{languages.join(' · ')}</p>
        </div>
      </div>

      <a className="cta" href={profile.telegram} target="_blank" rel="noreferrer">
        Say hello <Icon name="arrow" />
      </a>
    </section>
  );
}
