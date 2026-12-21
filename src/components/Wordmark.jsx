import './Wordmark.css';

// Assinatura desenhada na cor do texto em volta; o nome fica como texto para
// leitores de tela.
export default function Wordmark({ className = '' }) {
    return (
        <span className={`wordmark ${className}`}>
            <span className="visually-hidden">Iriedson Vilar</span>
        </span>
    );
}
