import React from 'react';

export default function Footer({ onOpenChangelog }) {
    return (
        <footer className="mt-12 mb-8 text-center text-sm text-text-dim border-t border-border pt-8 transition-colors">
            <p className="dark:text-white">2025 Evan Hughes | evan.hughes@lumen.com</p>
            <button
                onClick={onOpenChangelog}
                className="mt-3 text-brand-link hover:text-brand-accent hover:underline transition-colors text-xs"
            >
                View Changelog
            </button>
        </footer>
    );
}
