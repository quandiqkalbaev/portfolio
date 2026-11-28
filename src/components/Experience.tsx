import Icon from '../Icon';
import { experience } from '../data';
import Pills from './Pills';

export default function Experience() {
  return (
    <section id="experience" aria-label="Experience">
      <h3 className="sticky-title">Experience</h3>
      <ol className="jobs">
        {experience.map((job) => (
          <li key={job.company} className="card">
            <p className="period">{job.period}</p>
            <div>
              <h4>
                {job.title} ·{' '}
                {job.url ? (
                  <a className="company" href={job.url} target="_blank" rel="noreferrer">
                    {job.company} <Icon name="arrow" />
                  </a>
                ) : (
                  <span className="hl">{job.company}</span>
                )}
              </h4>
              <p className="loc">{job.location}</p>
              <ul className="points">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Pills items={job.tech} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
