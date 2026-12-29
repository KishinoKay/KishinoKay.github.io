import React from 'react';
import type { LinkType } from '../types';
import LinkIcon from './LinkIcon';


// 各タイプの既定の文言
const LABELS: Record<LinkType, string> = {
    github: 'GitHub',
    youtube: 'YouTube',
    notion: 'Learn more',
    other: 'Link',
};

// Propsの型定義
interface LinkButtonProps {
    label?: string;
    href?: string | null; // URLがない場合は表示しないため null も許容
    type?: LinkType;      // 指定がない場合は 'other' になる
    note?: string;        // "※Notionで詳細を見る" などの補足
    compact?: boolean;    // true なら小さなアイコンだけで表示する（label がある時は文字も出す）
}

const LinkButton: React.FC<LinkButtonProps> = ({ href, type = 'other', note, label, compact = false }) => {
    // hrefが空文字やnull/undefinedの場合は何もレンダリングしない
    if (!href) return null;

    const text = label || LABELS[type];
    const iconOnly = compact && !label;

    return (
        <div className="link-item">
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-link ${type} ${compact ? 'compact' : ''} ${iconOnly ? 'icon-only' : ''}`}
            aria-label={iconOnly ? text : undefined}
            title={iconOnly ? text : undefined}
            onClick={(e) => e.stopPropagation()}
        >
            <LinkIcon type={type} />
            {!iconOnly && <span>{text}</span>}
        </a>

        {/* 補足テキストがある場合のみ表示 */}
        {note && <span className="link-note">{note}</span>}
        </div>
    );
};

export default LinkButton;