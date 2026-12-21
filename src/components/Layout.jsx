import { useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { pages } from '../data/pages';
import { profile } from '../data/profile';
import { useLang } from '../i18n';
import Desk from './Desk';
import LangSwitch from './LangSwitch';
import Wordmark from './Wordmark';
import './Layout.css';

// A mesa em 3D fica sempre ao fundo; cada seção abre como uma ficha por cima.
export default function Layout({ children }) {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const { t, tr } = useLang();
    const overlayRef = useRef(null);
    const activeIndex = pages.findIndex((page) => page.path === pathname);
    const sheetOpen = activeIndex >= 0;

    const close = () => navigate('/');

    useEffect(() => {
        if (!sheetOpen) return undefined;
        overlayRef.current?.scrollTo({ top: 0 });
        overlayRef.current?.focus({ preventScroll: true });
        const root = document.documentElement;
        root.style.overflow = 'hidden';
        const onKey = (e) => {
            if (e.key === 'Escape' && !document.querySelector('dialog[open]')) navigate('/');
        };
        window.addEventListener('keydown', onKey);
        return () => {
            root.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [sheetOpen, pathname, navigate]);

    return (
        <div className="app">
            <main>
                <Desk active={sheetOpen ? activeIndex : null} />
                {!sheetOpen && children}

                {sheetOpen && (
                    <div
                        ref={overlayRef}
                        className="sheet-overlay"
                        tabIndex={-1}
                        onClick={(e) => e.target === e.currentTarget && close()}
                    >
                        <div className="cabinet">
                            <div className="sheet-top">
                                <LangSwitch />
                                <button type="button" className="close-sheet" onClick={close}>
                                    ✕ {t.backToDesk}
                                </button>
                            </div>
                            <nav className="index-tabs" aria-label={t.sections}>
                                {pages.map((page) => (
                                    <NavLink key={page.path} to={page.path} end className="index-tab" replace>
                                        <img src={page.icon} alt="" />
                                        <span className="index-tab-name">{tr(page.name)}</span>
                                    </NavLink>
                                ))}
                            </nav>
                            <div key={pathname} className="index-card">
                                {children}
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <footer className="footer">
                <p className="footer-name"><Wordmark /> {profile.city}</p>
                <ul className="footer-links">
                    {profile.links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} target="_blank" rel="noreferrer">{tr(link.label)}</a>
                        </li>
                    ))}
                    <li>
                        <a href={`mailto:${profile.email}`}>{t.email}</a>
                    </li>
                </ul>
            </footer>
        </div>
    );
}
