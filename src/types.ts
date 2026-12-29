// src/types.ts

// 作品データの型定義
export interface WorkLinks {
    label?: string;
    url?: string;
    type: LinkType;
    note?: string;
}

export interface WorkDetails {
    overview: string;
    devPeriod: string;
    teamSize: string;
    techStack: string;
    role: string;
    techPoints: string[];
    commitment: string[];
}

// 作品の区分。入社後の実績は '仕事' を使う
export type WorkCategory = '仕事' | '授業' | 'ハッカソン' | '個人開発' | 'チーム開発';

export interface Work {
    id: string;
    title: string;
    category: WorkCategory;
    year?: string;       // 制作年。未入力なら表示しない
    featured?: boolean;  // true の作品は「代表作」として大きく表示する
    award?: string;
    summary: string;
    images: string[];
    video: string | null;
    links: WorkLinks[];
    details: WorkDetails;
}

// スキルデータの型定義
export interface Skill {
    name: string;
    icon: string;
}

// 経験データの型定義
// 'work' は該当が1件もなければ見出しごと表示しない
export type ExperienceKind = 'work' | 'education' | 'activity';

export interface Experience {
    kind: ExperienceKind;
    date: string;
    title: string;
    desc: string;
    note?: string;
    url?: string;
    type?: LinkType;
}

// 1. リンクの種類の型定義
export type LinkType = 'github' | 'youtube' | 'notion' | 'other';