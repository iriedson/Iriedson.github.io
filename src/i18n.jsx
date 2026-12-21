import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { strings } from './data/strings';

const KEY = 'lang';
const LANGS = ['pt', 'en'];
const LangContext = createContext(null);

// Ordem: ?lang= no endereço, escolha salva, idioma do navegador.
function initialLang() {
    const asked = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(asked)) return asked;
    try {
        const saved = localStorage.getItem(KEY);
        if (LANGS.includes(saved)) return saved;
    } catch {
        // localStorage bloqueado
    }
    return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function LangProvider({ children }) {
    const [lang, setLangState] = useState(initialLang);

    useEffect(() => {
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        document.querySelector('meta[name="description"]')?.setAttribute('content', strings[lang].description);
    }, [lang]);

    const value = useMemo(() => ({
        lang,
        t: strings[lang],
        // { pt, en } vira o texto do idioma atual; o resto passa direto
        tr: (v) => (v && typeof v === 'object' && 'pt' in v ? v[lang] : v),
        setLang: (next) => {
            setLangState(next);
            // sem isto, recarregar a página desfaria a escolha
            const url = new URL(window.location.href);
            if (url.searchParams.has('lang')) {
                url.searchParams.delete('lang');
                window.history.replaceState(window.history.state, '', url);
            }
            try {
                localStorage.setItem(KEY, next);
            } catch {
                // localStorage bloqueado
            }
        },
    }), [lang]);

    return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
