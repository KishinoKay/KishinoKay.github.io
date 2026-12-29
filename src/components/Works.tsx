import React from 'react';
import type { Work } from '../types';
import { worksData } from '../data';
import WorkCard from './WorkCard';

type Props = {
    onWorkClick: (work: Work) => void;
};

const featuredWorks = worksData.filter((work) => work.featured);
const otherWorks = worksData.filter((work) => !work.featured);

const Works: React.FC<Props> = ({ onWorkClick }) => {
    return (
        <section id="works" className="section">
        <div className="container">
            <h2 className="section-title">Works</h2>

            <h3 className="group-title">代表作</h3>
            <div className="featured-works">
            {featuredWorks.map((work) => (
                <WorkCard key={work.id} work={work} onClick={onWorkClick} />
            ))}
            </div>

            <h3 className="group-title">その他の作品</h3>
            <div className="works-grid">
            {otherWorks.map((work) => (
                <WorkCard key={work.id} work={work} onClick={onWorkClick} />
            ))}
            </div>
        </div>
        </section>
    );
};

export default Works;
