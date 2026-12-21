import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import foto from '../assets/foto.jpeg';
import { profile } from '../data/profile';
import { useLang } from '../i18n';
import CvDialog from '../components/CvDialog';
import NewsCarousel from '../components/NewsCarousel';
import './pages.css';

export default function Sobre() {
    const { t, tr } = useLang();
    const dialogRef = useRef(null);
    const [params, setParams] = useSearchParams();

    // /sobre?cv abre o currículo direto
    useEffect(() => {
        if (params.has('cv') && !dialogRef.current?.open) dialogRef.current?.showModal();
    }, [params]);

    const openCv = () => {
        dialogRef.current?.showModal();
        setParams({ cv: '' }, { replace: true });
    };
    const onCvClose = () => setParams({}, { replace: true });

    return (
        <article className="sheet home">
            <title>{`${tr({ pt: 'Sobre', en: 'About' })} · Iriedson Vilar`}</title>

            <figure className="pasted-photo">
                <img src={foto} alt={t.photoAlt} />
            </figure>

            <header className="cover-about">
                <h1 className="name-tape">
                    Iriedson <span>Vilar</span>
                </h1>
                <ul className="plain-list roles">
                    {tr(profile.roles).map((role) => <li key={role}>{role}</li>)}
                </ul>
                <p className="cover-intro">{tr(profile.intro)}</p>
                <ul className="plain-list contact-row">
                    <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                    {profile.links.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} target="_blank" rel="noreferrer">{tr(l.label)}</a>
                        </li>
                    ))}
                </ul>
                <button type="button" className="stamp" onClick={openCv}>
                    {t.fullCv}
                </button>
            </header>

            <NewsCarousel />

            <CvDialog ref={dialogRef} onClose={onCvClose} />
        </article>
    );
}
