import { useScrollAnimation } from '../lib/useScrollAnimation';
import './Extracurriculars.css';

export default function Extracurriculars() {
  const ref = useScrollAnimation();

  const activities = [
    { title: 'E-Gaming Winner', desc: 'Visio Spark 2022 Tournament', icon: '🏆' },
    { title: 'E-Gaming President', desc: 'SOFTEC Society Leadership', icon: '👑' },
    { title: 'Event Organizer', desc: 'COMBITS 2025 Coordination', icon: '🎯' },
    { title: 'Media Team', desc: 'Arts & Media Management', icon: '📸' },
  ];

  return (
    <section className="extracurriculars section" ref={ref}>
      <div className="container">
        <h2 className="section-title">
          <span className="italic-gold">Beyond Code</span>
        </h2>

        <div className="activities-grid">
          {activities.map((activity, idx) => (
            <div
              key={idx}
              className="activity-card gold-border"
              data-scroll-animate
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="activity-icon">{activity.icon}</div>
              <h4>{activity.title}</h4>
              <p>{activity.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
