// Portfolio content cache (stale-while-revalidate).
// A refresh renders the last saved content instantly, then Firebase
// is queried in the background and the page updates if anything changed.
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { applyPalette, cachePalette } from './theme';

const CACHE_KEY = 'portfolio-data-v1';

export function readCachedData() {
    try {
        const data = JSON.parse(localStorage.getItem(CACHE_KEY));
        return data && typeof data === 'object' ? data : null;
    } catch {
        return null;
    }
}

function writeCachedData(data) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch { /* storage full or unavailable */ }
}

// Current entries first, then newest start date first
const byDate = (a, b) => {
    if (!!a.current !== !!b.current) return a.current ? -1 : 1;
    return (b.startDate || '').localeCompare(a.startDate || '');
};

const list = async (name) => {
    const snap = await getDocs(collection(db, name));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

async function fetchProfile() {
    const main = await getDoc(doc(db, 'profile', 'main'));
    if (main.exists()) return main.data();
    const all = await getDocs(collection(db, 'profile'));
    return all.empty ? null : all.docs[0].data();
}

async function fetchTheme() {
    const snap = await getDoc(doc(db, 'themes', 'current'));
    const palette = snap.exists() ? snap.data().palette : null;
    if (palette) {
        applyPalette(palette);
        cachePalette(palette);
    }
}

// Fetch everything in parallel, then save it for the next visit
export async function fetchPortfolioData() {
    const [, profile, skills, technologies, projects, experience, education] = await Promise.all([
        fetchTheme().catch((err) => console.error('Theme fetch error:', err)),
        fetchProfile(),
        list('skills'),
        list('technologies'),
        list('projects'),
        list('experience'),
        list('education'),
    ]);

    const data = {
        profile,
        skills,
        technologies,
        projects,
        experience: experience.sort(byDate),
        education: education.sort(byDate),
    };
    writeCachedData(data);
    return data;
}
