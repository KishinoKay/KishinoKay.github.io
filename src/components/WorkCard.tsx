import React from 'react';
import type { Work } from '../types';
import LinkButton from './LinkButton';

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

type Props = {
    work: Work;
    onClick: (work: Work) => void;
};

const WorkCard: React.FC<Props> = ({ work, onClick }) => {
    const { details } = work;

    return (
        <div className={`work-card ${work.featured ? 'featured' : ''}`} onClick={() => onClick(work)}>
            <div className="work-media">
            {work.video ? (
                <div className="video-container">
                <iframe
                    src={work.video}
                    title={work.title}
                    loading="lazy"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
                </div>
            ) : work.images.length === 0 ? (
                <div className="no-image">画像準備中</div>
            ) : (
                <Swiper
                    modules={[Pagination, Navigation, Autoplay]}
                    pagination={{ clickable: true }}
                    navigation
                    loop={true}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    className="swiper"
                >
                    {work.images.map((img, idx) => (
                        <SwiperSlide key={idx}>
                        <img src={img} alt={`${work.title} ${idx + 1}`} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
            </div>

            <div className="work-content">
                <div className="work-tags">
                    <span className="work-tag">{work.category}</span>
                    {work.year && <span className="work-tag">{work.year}</span>}
                    {work.award && <span className="work-tag award">{work.award}</span>}
                </div>
                <h4 className="work-title">{work.title}</h4>
                <div className="work-summary">{work.summary}</div>
                <dl className="work-facts">
                    <div><dt>担当</dt><dd>{details.role}</dd></div>
                    <div><dt>規模</dt><dd>{details.teamSize} / {details.devPeriod}</dd></div>
                    <div><dt>技術</dt><dd>{details.techStack}</dd></div>
                </dl>
                <div className="work-links">
                    <button
                        type="button"
                        className="work-detail-btn"
                        aria-label={`${work.title}の詳細を見る`}
                        onClick={(e) => { e.stopPropagation(); onClick(work); }}
                    >
                        詳細を見る
                    </button>
                    {work.links.map((link, index) => (
                        <LinkButton
                            key={index}
                            label={link.label}
                            href={link.url}
                            type={link.type}
                            note={link.note} // ボタンの文字を指定
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkCard;
