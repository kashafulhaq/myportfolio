import { useScrollAnimation } from '../lib/useScrollAnimation';
import './Skills.css';

export default function Skills() {
  const ref = useScrollAnimation();

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Laravel', 'PHP', 'MySQL', 'SQL', 'APIs'],
    },
    {
      title: 'Mobile & AI',
      skills: ['Flutter', 'Dart', 'Python', 'ML/AI', 'Firebase', 'Native'],
    },
    {
      title: 'Tools & DevOps',
      skills: ['Git', 'GitHub', 'Docker', 'Linux', 'VS Code', 'Figma'],
    },
    {
      title: 'Soft Skills',
      skills: ['Problem Solving', 'Communication', 'Leadership', 'Teamwork', 'Project Management', 'Mentoring'],
    },
    {
      title: 'Languages',
      skills: ['English', 'Urdu', 'JavaScript', 'Python', 'PHP', 'Dart'],
    },
  ];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <h2 className="section-title" ref={ref}>
          Technical <span className="italic-gold">Skills</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="skill-card gold-border"
              data-scroll-animate
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <h3 className="skill-category">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
