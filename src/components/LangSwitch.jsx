import { useLang } from '../i18n';
import './LangSwitch.css';

const options = [
    { code: 'pt', short: 'PT', name: 'Português', tag: 'pt-BR' },
    { code: 'en', short: 'EN', name: 'English', tag: 'en' },
];

export default function LangSwitch({ className = '' }) {
    const { lang, setLang, t } = useLang();
    return (
        <div className={`lang-switch ${className}`} role="group" aria-label={t.langLabel}>
            {options.map((o) => (
                <button
                    key={o.code}
                    type="button"
                    lang={o.tag}
                    aria-label={`${o.short}, ${o.name}`}
                    aria-pressed={lang === o.code}
                    onClick={() => setLang(o.code)}
                >
                    {o.short}
                </button>
            ))}
        </div>
    );
}
