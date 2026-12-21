import { myAuthorName, publications, softwareRegistrations } from '../data/publications';
import { useLang } from '../i18n';
import './pages.css';

const years = [...publications, ...softwareRegistrations].map((p) => p.year);
const range = [...new Set([Math.min(...years), Math.max(...years)])].join('–');

export default function Publicacoes() {
    const { t, tr } = useLang();
    const title = tr({ pt: 'Publicações', en: 'Publications' });
    return (
        <article className="sheet">
            <title>{`${title} · Iriedson Vilar`}</title>
            <h1 className="page-title">{title}</h1>
            <p className="mono muted pub-count">
                {[t.papers(publications.length), t.registrations(softwareRegistrations.length), range].join(' · ')}
            </p>

            <section className="section">
                <h2 className="section-title">{t.papersTitle}</h2>
                <ol className="plain-list pub-list">
                    {publications.map((pub) => (
                        <li key={pub.title}>
                            <p className="mono pub-year">{pub.year}</p>
                            <div>
                                <h3 className="pub-title">
                                    <a href={pub.url} target="_blank" rel="noreferrer">{pub.title}</a>
                                </h3>
                                <p className="pub-authors">
                                    {pub.authors.map((a, i) => (
                                        <span key={a}>
                                            {i > 0 && ', '}
                                            {a === myAuthorName ? <strong>{a}</strong> : a}
                                        </span>
                                    ))}
                                </p>
                                <p className="pub-venue">{pub.venue}</p>
                                {pub.summary && <p className="pub-summary">{tr(pub.summary)}</p>}
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="section">
                <h2 className="section-title">{t.softwareTitle}</h2>
                <ol className="plain-list pub-list">
                    {softwareRegistrations.map((reg) => (
                        <li key={reg.title}>
                            <p className="mono pub-year">{reg.year}</p>
                            <div>
                                <h3 className="pub-title">{reg.title}</h3>
                                <p>{tr(reg.kind)} · {tr(reg.number)}</p>
                                <p className="pub-venue">{tr(reg.context)}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </article>
    );
}
