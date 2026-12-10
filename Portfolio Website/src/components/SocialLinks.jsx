import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { getGithub, getLinkedin, getMobile, telHref } from '../utils/contact';

const getSocials = (profile) => [
    { label: 'GitHub', icon: Github, href: getGithub(profile) },
    { label: 'LinkedIn', icon: Linkedin, href: getLinkedin(profile) },
    profile?.email && {
        label: 'Email',
        icon: Mail,
        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
    },
    { label: `Call ${getMobile(profile)}`, icon: Phone, href: telHref(getMobile(profile)), internal: true },
].filter(Boolean);

const SocialLinks = ({ profile, className = '' }) => (
    <div className={`flex items-center gap-3 ${className}`}>
        {getSocials(profile).map(({ label, icon: Icon, href, internal }) => (
            <a
                key={label}
                href={href}
                target={internal ? undefined : '_blank'}
                rel={internal ? undefined : 'noreferrer'}
                aria-label={label}
                title={label}
                className="rounded-lg border p-2.5 text-slate-400 transition-colors hover:border-primary/50 hover:text-primary"
            >
                <Icon size={16} />
            </a>
        ))}
    </div>
);

export default SocialLinks;
