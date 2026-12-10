import React, { useState } from 'react';

// Names people commonly type that don't map directly to a Simple Icons slug.
const ALIASES = {
    js: 'javascript',
    ts: 'typescript',
    node: 'nodedotjs',
    nodejs: 'nodedotjs',
    react: 'react',
    reactjs: 'react',
    reactnative: 'react',
    vue: 'vuedotjs',
    vuejs: 'vuedotjs',
    next: 'nextdotjs',
    nextjs: 'nextdotjs',
    nuxt: 'nuxtdotjs',
    nuxtjs: 'nuxtdotjs',
    express: 'express',
    expressjs: 'express',
    angularjs: 'angular',
    tailwind: 'tailwindcss',
    mongo: 'mongodb',
    postgres: 'postgresql',
    golang: 'go',
    'c++': 'cplusplus',
    cpp: 'cplusplus',
    'c#': 'csharp',
    csharp: 'csharp',
    dotnet: 'dotnet',
    '.net': 'dotnet',
    html: 'html5',
    css3: 'css',
    sass: 'sass',
    scss: 'sass',
    gcp: 'googlecloud',
    googlecloud: 'googlecloud',
    k8s: 'kubernetes',
    vscode: 'visualstudiocode',
    visualstudiocode: 'visualstudiocode',
    git: 'git',
    restapi: 'openapiinitiative',
    threejs: 'threedotjs',
    socketio: 'socketdotio',
    flutter: 'flutter',
    springboot: 'springboot',
    spring: 'spring',
    jupyternotebook: 'jupyter',
    jupyterlab: 'jupyter',
    jupyternotebooks: 'jupyter',
};

// Logos Simple Icons removed for trademark reasons: load them from Devicon instead.
const DEVICON = {
    java: 'java/java-original',
    csharp: 'csharp/csharp-original',
    visualstudiocode: 'vscode/vscode-original',
    playwright: 'playwright/playwright-original',
};

// Brands whose logo is black or near-black: render them in white so they show on the dark background.
const DARK_BRANDS = new Set([
    'github', 'nextdotjs', 'express', 'vercel', 'threedotjs', 'socketdotio', 'apple',
    'rust', 'notion', 'x', 'json', 'githubactions', 'markdown', 'unity', 'ios', 'macos',
    'symfony', 'shadcnui', 'prisma', 'flask', 'ollama', 'openai', 'medium', 'wordpress',
    'jetbrains', 'mysql', 'sqlite',
]);

const toSlug = (name = '') => {
    const raw = name.trim().toLowerCase();
    if (ALIASES[raw]) return ALIASES[raw];
    const compact = raw.replace(/\s+/g, '');
    if (ALIASES[compact]) return ALIASES[compact];
    if (compact.startsWith('jupyter')) return 'jupyter';
    return compact
        .replace(/\+/g, 'plus')
        .replace(/#/g, 'sharp')
        .replace(/\./g, 'dot')
        .replace(/[^a-z0-9]/g, '');
};

const TechIcon = ({ name, size = 14, className = '' }) => {
    const [failed, setFailed] = useState(false);
    const slug = toSlug(name);
    if (!slug || failed) return null;

    const src = DEVICON[slug]
        ? `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${DEVICON[slug]}.svg`
        : `https://cdn.simpleicons.org/${slug}${DARK_BRANDS.has(slug) ? '/white' : ''}`;
    return (
        <img
            src={src}
            alt=""
            aria-hidden="true"
            width={size}
            height={size}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`shrink-0 ${className}`}
            style={{ width: size, height: size }}
        />
    );
};

export default TechIcon;
