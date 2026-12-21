import { useState } from 'react';
import { archiveProjects, liveSites } from '../data/projects';
import { useLang } from '../i18n';
import './pages.css';

function ArchiveItem({ project }) {
    const { t, tr } = useLang();
    const [showVideo, setShowVideo] = useState(false);
    return (
        <li>
            <div className="project-head">
                <h3>{tr(project.name)}</h3>
                <span className="mono">{[project.year, tr(project.context)].filter(Boolean).join(' · ')}</span>
            </div>
            <p className="measure">{tr(project.description)}</p>
            <p className="mono muted">{project.stack}</p>
            <div className="row-links">
                {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">{t.repository}</a>
                )}
                {project.video && (
                    <button
                        type="button"
                        className="link-button"
                        onClick={() => setShowVideo((v) => !v)}
                        aria-expanded={showVideo}
                    >
                        {showVideo ? t.closeVideo : t.watchVideo}
                    </button>
                )}
            </div>
            {showVideo && (
                <div className="video">
                    <iframe
                        src={`${project.video}?autoplay=1`}
                        title={`${t.video}: ${tr(project.name)}`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )}
        </li>
    );
}

export default function Projetos() {
    const { t, tr } = useLang();
    const title = tr({ pt: 'Projetos', en: 'Projects' });
    return (
        <article className="sheet">
            <title>{`${title} · Iriedson Vilar`}</title>
            <h1 className="page-title page-title-spaced">{title}</h1>

            <section className="section">
                <h2 className="section-title">{t.live}</h2>
                <ul className="plain-list site-grid">
                    {liveSites.map((site) => (
                        <li key={site.name}>
                            <a className="site-card" href={site.url} target="_blank" rel="noreferrer">
                                <span className="site-name">{site.name}</span>
                                <span className="mono site-url">{site.url.replace(/^https:\/\/|\/$/g, '')}</span>
                                <span className="site-desc">{tr(site.description)}</span>
                            </a>
                            {site.repo && (
                                <a className="site-repo" href={site.repo} target="_blank" rel="noreferrer">
                                    {t.code}
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="section">
                <h2 className="section-title">{t.archive}</h2>
                <ul className="plain-list project-list">
                    {archiveProjects.map((p) => <ArchiveItem key={p.video} project={p} />)}
                </ul>
            </section>
        </article>
    );
}
