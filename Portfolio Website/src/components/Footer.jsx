import React from 'react';
import { ArrowUp } from 'lucide-react';
import SocialLinks from './SocialLinks';

const Footer = ({ profile }) => (
    <footer className="border-t">
        <div className="container-site flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
            <p className="text-sm text-slate-500 text-center md:text-left">
                &copy; {new Date().getFullYear()} {profile?.firstName} {profile?.lastName}.{' '}
                {profile?.footerText || 'Crafted with Engineering Precision.'}
            </p>
            <div className="flex items-center gap-3">
                <SocialLinks profile={profile} />
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    aria-label="Back to top"
                    className="rounded-lg border p-2.5 text-slate-400 transition-colors hover:border-primary/50 hover:text-primary"
                >
                    <ArrowUp size={16} />
                </button>
            </div>
        </div>
    </footer>
);

export default Footer;
