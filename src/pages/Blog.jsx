import me from '../assets/ucanbaby.png';
import barrier from '../assets/page_construction.png';
import song from '../assets/elevator_song.mp3';
import { useLang } from '../i18n';
import './pages.css';

export default function Blog() {
    const { t } = useLang();
    return (
        <article className="sheet">
            <title>Blog · Iriedson Vilar</title>
            <h1 className="page-title">Blog</h1>
            <p className="page-intro">
                {t.blogIntro}
            </p>
            <audio className="blog-audio" controls preload="none">
                <source src={song} type="audio/mpeg" />
            </audio>
            <div className="blog-art">
                <img className="blog-me" src={me} alt={t.blogMeAlt} />
                <div>
                    <p className="blog-shout">{t.blogShout}</p>
                    <img className="blog-barrier" src={barrier} alt={t.blogBarrierAlt} />
                </div>
            </div>
        </article>
    );
}
