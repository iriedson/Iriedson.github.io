import { forwardRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import '@fontsource/cmu-serif/500.css';
import '@fontsource/cmu-serif/500-italic.css';
import '@fontsource/cmu-serif/700.css';
import '@fontsource/cmu-serif/700-italic.css';
import { cv as cvs } from '../data/cv';
import { useLang } from '../i18n';
import LangSwitch from './LangSwitch';
import './CvDialog.css';

// Trechos entre **asteriscos** viram negrito.
function Rich({ text }) {
    return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

function Joined({ children }) {
    return children.map((child, i) => (
        <span key={i}>
            {i > 0 && <span className="cv-sep" aria-hidden="true"> ◇ </span>}
            {child}
        </span>
    ));
}

// Na tela, o currículo segue o visual do site; no PDF (impressão), o modelo
// resume.cls do LaTeX.
const CvDialog = forwardRef(function CvDialog({ onClose }, ref) {
    const { lang, t } = useLang();
    const cv = cvs[lang];
    // a fonte só é usada na impressão: carrega antes, para não faltar no PDF
    useEffect(() => {
        ['500', 'italic 500', '700', 'italic 700'].forEach((style) => document.fonts?.load(`${style} 11pt "CMU Serif"`));
    }, []);

    return createPortal(
        <dialog ref={ref} className="cv-dialog" onClose={onClose} aria-labelledby="cv-title">
            <div className="cv-actions">
                <LangSwitch />
                <button type="button" className="stamp" onClick={() => window.print()}>
                    {t.downloadPdf}
                </button>
                <button type="button" className="link-button" onClick={() => ref.current?.close()}>
                    {t.close}
                </button>
            </div>

            <article className="cv-sheet" lang={lang === 'pt' ? 'pt-BR' : 'en'}>
                <header className="cv-header">
                    <h1 id="cv-title">{cv.name}</h1>
                    <p className="cv-address">
                        <Joined>{cv.address}</Joined>
                    </p>
                    <p className="cv-address">
                        <Joined>
                            {cv.links.map((l) => (
                                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                            ))}
                        </Joined>
                    </p>
                </header>

                <section>
                    <h2>{cv.headings.profile}</h2>
                    <div className="cv-body">
                        <p>{cv.profile}</p>
                    </div>
                </section>

                <section>
                    <h2>{cv.headings.experience}</h2>
                    <div className="cv-body">
                        {cv.experience.map((job) => (
                            <div className="cv-entry" key={job.org + job.when}>
                                <div className="cv-line">
                                    <strong>{job.org}</strong>
                                    <span className="cv-when">{job.when}</span>
                                </div>
                                <div className="cv-line cv-sub">
                                    <em>{job.role}</em>
                                    <em>{job.place}</em>
                                </div>
                                <ul>
                                    {job.items.map((item) => <li key={item}><Rich text={item} /></li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>{cv.headings.education}</h2>
                    <div className="cv-body">
                        {cv.education.map((ed) => (
                            <div className="cv-entry cv-entry-tight" key={ed.course}>
                                <div className="cv-line">
                                    <strong>{ed.org}</strong>
                                    <span className="cv-when">{ed.when}</span>
                                </div>
                                <div>{ed.course}</div>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>{cv.headings.skills}</h2>
                    <div className="cv-body">
                        <table className="cv-table">
                            <tbody>
                                {cv.skills.map((s) => (
                                    <tr key={s.group}>
                                        <th scope="row">{s.group}</th>
                                        <td>{s.items}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <h2>{cv.headings.languages}</h2>
                    <div className="cv-body">
                        {cv.languages.map((l) => (
                            <p key={l.name}><strong>{l.name}:</strong> {l.level}</p>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>{cv.headings.publications}</h2>
                    <div className="cv-body">
                        {cv.publications.map((pub) => (
                            <p className="cv-pub" key={pub.url}>
                                <em>{pub.kind}:</em> <strong>{pub.title}</strong>, {cv.publishedAt} {pub.venue}.{' '}
                                {cv.availableAt} <a href={pub.url} target="_blank" rel="noreferrer">{pub.url}</a>
                            </p>
                        ))}
                        {cv.software.map((reg) => (
                            <p className="cv-pub" key={reg.title}>
                                <em>{reg.kind}:</em> <strong>{reg.title}</strong> – {reg.detail}
                            </p>
                        ))}
                    </div>
                </section>
            </article>
        </dialog>,
        document.body
    );
});

export default CvDialog;
