import React from 'react';
import type { ExperienceKind } from '../types';
import { experienceData } from '../data';
import LinkButton from './LinkButton';

const GROUPS: { kind: ExperienceKind; label: string }[] = [
    { kind: 'work', label: '職歴' },
    { kind: 'activity', label: '活動・資格' },
    { kind: 'education', label: '学歴' },
];

const Experience: React.FC = () => {
    return (
        <section id="experience" className="section">
        <div className="container">
            <h2 className="section-title">Education & Activities</h2>
            {GROUPS.map(({ kind, label }) => {
                const items = experienceData.filter((exp) => exp.kind === kind);
                if (items.length === 0) return null;

                return (
                    <div key={kind} className="experience-group">
                    <h3 className="group-title">{label}</h3>
                    <div className="experience-list">
                    {items.map((exp, index) => (
                        <div key={index} className="experience-item">
                        <p className="experience-date">{exp.date}</p>
                        <h4 className="experience-title">{exp.title}</h4>
                        <p className="experience-description">{exp.desc}</p>
                        <LinkButton
                            href={exp.url}
                            type={exp.type}
                            note={exp.note}
                        />
                        </div>
                    ))}
                    </div>
                    </div>
                );
            })}
        </div>
        </section>
    );
};
export default Experience;
