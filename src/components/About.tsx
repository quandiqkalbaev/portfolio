import { profile } from '../data';

export default function About() {
  return (
    <section id="about" aria-label="About">
      <h3 className="sticky-title">About</h3>
      <p>
        I'm a developer from <strong>{profile.location}</strong> who started in front-end and now builds{' '}
        <strong>AI agents</strong>. At <strong>Lincoln Labs</strong> I build AI agent skills with Claude Code and MCP
        that automate how our team builds websites, and I've shipped 20+ custom WordPress sites from initial setup to
        launch.
      </p>
      <p>
        Before that I built pixel-perfect, animation-heavy interfaces at <strong>AX Technologies</strong> and as a
        freelancer, working with HTML, SCSS, JavaScript and GSAP.
      </p>
    </section>
  );
}
