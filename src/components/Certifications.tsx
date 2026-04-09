import { useScrollAnimation } from '../lib/useScrollAnimation';
import './Certifications.css';

export default function Certifications() {
  const ref = useScrollAnimation();

  const certifications = [
    { name: 'Elevvo Pathways Certification', year: '2025', desc: 'Web Development & Full Stack' },
    { name: 'Encoder Bytes', year: '2024', desc: 'Professional Development' },
    { name: 'COMSATS University', year: '2026', desc: 'Computer Science Degree' },
  ];

  return (
    <section className="certifications section" ref={ref}>
      <div className="container">
        <h2 className="section-title">
          <span className="italic-gold">Certifications</span>
        </h2>

        <div className="certifications-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-item gold-border" data-scroll-animate>
              <div className="cert-diamond"></div>
              <h4>{cert.name}</h4>
              <p className="cert-year">{cert.year}</p>
              <p className="cert-desc">{cert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
