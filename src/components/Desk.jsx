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
    const bubble = useRef(null);
    const counts = useRef({});
    const [said, setSaid] = useState(null);
    const [hovered, setHovered] = useState(null);
    const [has3d, setHas3d] = useState(true);

    useEffect(() => {
        control.current?.setHover(hovered);
    }, [hovered]);

    useEffect(() => {
        if (!said) return undefined;
        const id = setTimeout(() => setSaid(null), 2600);
        return () => clearTimeout(id);
    }, [said]);

    const say = (key) => {
        if (!key) {
            setSaid(null);
            return;
        }
        const count = counts.current[key] ?? 0;
        counts.current[key] = count + 1;
        setSaid({ key, count });
    };
    const speaker = said && t.desk.says[said.key];

    const open = (i) => navigate(pages[i].path);

    return (
        <div className={`desk${has3d ? '' : ' no-3d'}`}>
            {has3d && (
                <Suspense fallback={<div className="desk-canvas desk-loading" />}>
                    <DeskScene
                        active={active}
                        texts={t.desk}
                        tagRefs={tags}
                        bubbleRef={bubble}
                        controlRef={control}
                        onHover={setHovered}
                        onPick={open}
                        onSay={say}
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

            <div ref={bubble} className="desk-bubble-anchor" role="status">
                {speaker && active == null && (
                    <p key={`${said.key}-${said.count}`} className="desk-bubble">
                        <strong>{speaker.name}: </strong>
                        {speaker.lines[said.count % speaker.lines.length]}
                    </p>
                )}
            </div>

            {active == null && <LangSwitch className="desk-lang" />}
        </div>
    );
}
