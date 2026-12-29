import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
        <div className="container">
            <p>&copy; 2025-{new Date().getFullYear()} Yuto Asari. All Rights Reserved.</p>
        </div>
        </footer>
    );
};
export default Footer;