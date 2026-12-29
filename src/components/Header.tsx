import React, { useState } from 'react';

type Props = {
    isDarkMode: boolean;
    toggleTheme: () => void;
};

const Header: React.FC<Props> = ({ isDarkMode, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="header">
        <div className="container">
            <h1 className="header-logo">Yuto Asari's Portfolio</h1>
            <nav id="site-nav" className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <ul onClick={() => setIsMenuOpen(false)}>
                <li><a href="#about">自己紹介</a></li>
                <li><a href="#works">開発記録</a></li>
                <li><a href="#research">研究</a></li>
                <li><a href="#skills">開発スキル</a></li>
                <li><a href="#experience">経験</a></li>
            </ul>
            </nav>
            <div className="header-actions">
                <button
                    className="theme-toggle-btn"
                    onClick={toggleTheme}
                    aria-label={isDarkMode ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
                >
                {isDarkMode ? '☀️' : '🌙'}
                </button>
                <button
                    className="menu-toggle-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
                    aria-expanded={isMenuOpen}
                    aria-controls="site-nav"
                >
                {isMenuOpen ? '✕' : '☰'}
                </button>
            </div>
        </div>
        </header>
    );
};

export default Header;