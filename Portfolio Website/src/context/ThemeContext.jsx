import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import { applyPalette, cachePalette, readCachedPalette } from '../utils/theme';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    // Start from the cached palette so the first render already has the right colors
    const [theme, setTheme] = useState(readCachedPalette);

    useEffect(() => {
        const unsub = onSnapshot(doc(db, 'themes', 'current'), (snap) => {
            const palette = snap.exists() ? snap.data().palette : null;
            if (!palette) return;
            setTheme(palette);
            applyPalette(palette);
            cachePalette(palette);
        });
        return () => unsub();
    }, []);

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
