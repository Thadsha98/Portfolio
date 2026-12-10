// Contact details shared by the hero, contact section and footer.
// Profile fields from the admin panel win; these are the fallbacks.
export const DEFAULT_LINKEDIN = 'https://www.linkedin.com/in/thadshajini-rajakulasingam/';
export const DEFAULT_GITHUB = 'https://github.com/Thadsha98';
export const DEFAULT_MOBILE = '0763760534';

export const getMobile = (profile) => profile?.mobile || DEFAULT_MOBILE;
export const getGithub = (profile) => profile?.github || DEFAULT_GITHUB;
export const getLinkedin = (profile) => profile?.linkedin || DEFAULT_LINKEDIN;

// Sri Lankan local number (07XXXXXXXX) -> tel:+947XXXXXXXX
export const telHref = (mobile) => {
    const digits = String(mobile).replace(/[^\d+]/g, '');
    if (digits.startsWith('+')) return `tel:${digits}`;
    if (digits.startsWith('0')) return `tel:+94${digits.slice(1)}`;
    return `tel:${digits}`;
};
