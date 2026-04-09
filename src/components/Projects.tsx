import { useScrollAnimation } from '../lib/useScrollAnimation';
import './Projects.css';

export default function Projects() {
  const ref = useScrollAnimation();

  const projects = [
    {
      id: 1,
      number: '01',
      title: 'Campus2Career',
      category: 'Web Development',
      description:
        'A comprehensive career guidance platform for students featuring job listings, project archives, and intelligent chatbot support.',
      tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Bootstrap'],
      link: 'https://github.com/kashafulhaq/campus2career',
    },
    {
      id: 2,
      number: '02',
      title: 'Pebbles Website',
      category: 'Frontend',
      description:
        'Modern, responsive website for a client featuring elegant UI/UX design and smooth interactions.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      link: '#',
    },
    {
      id: 3,
      number: '03',
      title: 'AI Healthcare',
      category: 'AI & Backend',
      description:
        'Intelligent healthcare application leveraging artificial intelligence for patient analysis and medical insights.',
      tech: ['Python', 'ML/AI', 'Node.js', 'MongoDB', 'React'],
      link: '#',
    },
    {
      id: 4,
      number: '04',
      title: 'Esports Team Manager',
      category: 'Web Application',
      description:
        'Performance tracking dashboard for esports teams with match analytics, player statistics, and detailed KPI insights.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'ShadCN-UI'],
      link: '#',
    },
  ];

  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <h2 className="section-title" ref={ref}>
          Featured <span className="italic-gold">Work</span>
        </h2>

        {/* Featured Project */}
        <div className="featured-project" data-scroll-animate>
          <div className="featured-content">
            <span className="project-number">{featuredProject.number}</span>
            <h3 className="project-title">{featuredProject.title}</h3>
            <span className="project-category">{featuredProject.category}</span>
            <p className="project-description">{featuredProject.description}</p>
            <div className="project-tech">
              {featuredProject.tech.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
            <a href={featuredProject.link} className="project-link">
              View Project →
            </a>
          </div>
          <div className="featured-spacer"></div>
        </div>

        {/* Other Projects Grid */}
        <div className="projects-grid">
          {otherProjects.map((project) => (
            <div
              key={project.id}
              className="project-card gold-border"
              data-scroll-animate
            >
              <span className="project-number-small">{project.number}</span>
              <h4 className="project-title-small">{project.title}</h4>
              <span className="project-category-small">{project.category}</span>
              <p className="project-desc-small">{project.description}</p>
              <div className="project-tech-small">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-pill-small">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.link} className="project-link-small">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
