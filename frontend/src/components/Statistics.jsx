import React from 'react';
import { GraduationCap, Bot, School, Trophy } from 'lucide-react';
import './Statistics.css';

const Statistics = () => {
  const stats = [
    { number: '5,000+', label: 'Students Trained', icon: GraduationCap },
    { number: '20+', label: 'Robotics Teams Associated', icon: Bot },
    { number: '11+', label: 'Schools & Organisations', icon: School },
    { number: '100+', label: 'Competition Participations', icon: Trophy },
  ];

  return (
    <section className="statistics-section">
      <div className="statistics-container">
        <div className="statistics-grid">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card"
            >
              <div className="stat-icon-wrapper">
                <stat.icon className="stat-icon" />
              </div>
              <div className="stat-divider"></div>
              <div className="stat-content">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
