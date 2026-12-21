import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pages } from '../data/pages';
import { useLang } from '../i18n';
import LangSwitch from './LangSwitch';
import './Desk.css';

const DeskScene = lazy(() => import('./DeskScene'));

// As etiquetas sobre os objetos também atendem teclado, leitor de tela e
// navegadores sem 3D.
export default function Desk({ active }) {
    const navigate = useNavigate();
    const { t, tr } = useLang();
    const control = useRef(null);
    const tags = useRef([]);
    const [hovered, setHovered] = useState(null);
    const [has3d, setHas3d] = useState(true);

    useEffect(() => {
        control.current?.setHover(hovered);
    }, [hovered]);

    const open = (i) => navigate(pages[i].path);

    return (
        <div className={`desk${has3d ? '' : ' no-3d'}`}>
            {has3d && (
                <Suspense fallback={<div className="desk-canvas desk-loading" />}>
                    <DeskScene
                        active={active}
                        texts={t.desk}
                        tagRefs={tags}
                        controlRef={control}
                        onHover={setHovered}
                        onPick={open}
                        onReady={(ok) => !ok && setHas3d(false)}
                    />
                </Suspense>
            )}

            {!has3d && <p className="desk-fallback-title name-tape">Iriedson <span>Vilar</span></p>}

            <nav className="desk-tags" aria-label={t.sections} inert={active != null ? true : undefined}>
                {pages.map((page, i) => (
                    <button
                        key={page.path}
                        ref={(el) => {
                            tags.current[i] = el;
                        }}
                        type="button"
                        className={`desk-tag${hovered === i ? ' is-hovered' : ''}`}
                        onClick={() => open(i)}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(i)}
                        onBlur={() => setHovered(null)}
                    >
                        <img src={page.icon} alt="" />
                        {tr(page.label)}
                    </button>
                ))}
            </nav>

            {active == null && <LangSwitch className="desk-lang" />}
        </div>
    );
}
