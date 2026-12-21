import { useRef } from 'react';
import { publications } from '../data/publications';
import { liveSites } from '../data/projects';
import { useLang } from '../i18n';
import './NewsCarousel.css';

const items = [
    ...publications.map((p) => ({ kind: 'paper', year: p.year, title: p.title, sub: p.venue, url: p.url })),
    ...liveSites.map((s) => ({ kind: 'liveSite', year: s.year, title: s.name, sub: s.description, url: s.url })),
].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

export default function NewsCarousel() {
    const { t, tr } = useLang();
    const track = useRef(null);
    const scroll = (dir) => {
        const el = track.current;
        if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
    };

    if (items.length === 0) return null;

    return (
        <section className="news" aria-label={t.news}>
            <div className="news-head">
                <h2 className="section-title">{t.news}</h2>
                {items.length > 1 && (
                    <div className={`news-arrows${items.length <= 3 ? ' news-arrows-narrow' : ''}`}>
                        <button type="button" onClick={() => scroll(-1)} aria-label={t.previous}>←</button>
                        <button type="button" onClick={() => scroll(1)} aria-label={t.next}>→</button>
                    </div>
                )}
            </div>
            <ul className="plain-list news-track" ref={track}>
                {items.map((item) => (
                    <li key={item.title}>
                        <a className="clipping" href={item.url} target="_blank" rel="noreferrer">
                            <span className="mono clipping-kind">{t[item.kind]}{item.year ? ` · ${item.year}` : ''}</span>
                            <span className="clipping-title">{item.title}</span>
                            <span className="clipping-sub">{tr(item.sub)}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
