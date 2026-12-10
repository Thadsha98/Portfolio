import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Linkedin, Github, Phone, ArrowUpRight } from 'lucide-react';
import { getGithub, getLinkedin, getMobile, telHref } from '../utils/contact';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';
import { toast, Toaster } from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';
import SectionHeading from './SectionHeading';

const Contact = ({ profile }) => {
    const theme = useTheme();
    const [sending, setSending] = useState(false);
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const update = (field) => (e) => setFormState({ ...formState, [field]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            toast.error('Email service not configured.');
            console.error('Missing EmailJS environment variables.');
            return;
        }

        setSending(true);
        try {
            await emailjs.send(serviceId, templateId, {
                from_name: formState.name,
                from_email: formState.email,
                message: formState.message,
                to_name: `${profile?.firstName || 'Thadsha'} ${profile?.lastName || ''}`,
            }, publicKey);

            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: [theme?.primary || '#22d3ee', theme?.secondary || '#818cf8', theme?.accent || '#34d399'],
            });
            toast.success('Message sent successfully!');
            setFormState({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('FAILED to send message:', error);
            toast.error('Failed to send message. Please try again.');
        } finally {
            setSending(false);
        }
    };

    const channels = [
        profile?.email && {
            icon: Mail,
            label: 'Email',
            value: profile.email,
            href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
        },
        {
            icon: Phone,
            label: 'Mobile',
            value: getMobile(profile),
            href: telHref(getMobile(profile)),
            internal: true,
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            value: 'Connect on LinkedIn',
            href: getLinkedin(profile),
        },
        {
            icon: Github,
            label: 'GitHub',
            value: getGithub(profile).replace(/^https?:\/\/(www\.)?/, ''),
            href: getGithub(profile),
        },
        profile?.address && {
            icon: MapPin,
            label: 'Location',
            value: profile.address,
            href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.address)}`,
        },
    ].filter(Boolean);

    return (
        <section id="contact" className="section">
            <Toaster position="bottom-right" toastOptions={{ style: { background: '#0b0f19', color: '#fff', border: '1px solid rgba(255,255,255,0.08)' } }} />
            <div className="container-site">
                <SectionHeading
                    index="04"
                    label="Contact"
                    title={<>Let's build something <span className="text-gradient">together</span></>}
                    subtitle="Have a project, a role, or just want to say hi? My inbox is always open — I'll get back to you as soon as I can."
                />

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Channels */}
                    <div className="flex flex-col gap-4 lg:col-span-5">
                        {channels.map((c, i) => (
                            <motion.a
                                key={c.label}
                                href={c.href}
                                target={c.internal ? undefined : '_blank'}
                                rel={c.internal ? undefined : 'noreferrer'}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06 }}
                                className="group card card-hover flex items-center gap-4 p-5"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-primary/10 text-primary">
                                    <c.icon size={18} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-slate-500">{c.label}</span>
                                    <span className="block truncate font-medium text-white">{c.value}</span>
                                </span>
                                <ArrowUpRight size={18} className="shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                            </motion.a>
                        ))}
                    </div>

                    {/* Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="card flex flex-col gap-5 p-6 md:p-8 lg:col-span-7"
                    >
                        <div>
                            <h3 className="font-display text-xl font-semibold text-white">Send me a message</h3>
                            <p className="mt-1 text-sm text-slate-400">Fill in the form and I'll reply to your email.</p>
                        </div>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <label className="block space-y-2">
                                <span className="text-sm font-medium text-slate-300">Name</span>
                                <input type="text" required value={formState.name} onChange={update('name')} placeholder="Your name" className="input" />
                            </label>
                            <label className="block space-y-2">
                                <span className="text-sm font-medium text-slate-300">Email</span>
                                <input type="email" required value={formState.email} onChange={update('email')} placeholder="you@example.com" className="input" />
                            </label>
                        </div>
                        {/* Message box grows to fill the card so the button sits at the bottom */}
                        <label className="flex flex-1 flex-col gap-2">
                            <span className="text-sm font-medium text-slate-300">Message</span>
                            <textarea rows="6" required value={formState.message} onChange={update('message')} placeholder="Tell me about your project or role…" className="input min-h-[160px] flex-1 resize-none" />
                        </label>
                        <button type="submit" disabled={sending} className="btn-primary group w-full disabled:cursor-not-allowed disabled:opacity-60">
                            {sending ? 'Sending…' : 'Send Message'}
                            {!sending && <Send size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
