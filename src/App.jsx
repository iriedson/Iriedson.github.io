import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import { LangProvider } from './i18n';
import Layout from './components/Layout';
import Mesa from './pages/Mesa';
import Sobre from './pages/Sobre';
import Publicacoes from './pages/Publicacoes';
import Projetos from './pages/Projetos';
import Blog from './pages/Blog';

export default function App() {
    return (
        <LangProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Mesa />} />
                        <Route path="/sobre" element={<Sobre />} />
                        <Route path="/curriculo" element={<Navigate to="/sobre?cv" replace />} />
                        <Route path="/publicacoes" element={<Publicacoes />} />
                        <Route path="/projetos" element={<Projetos />} />
                        <Route path="/blog" element={<Blog />} />
                        {/* endereços antigos */}
                        <Route path="/my-resume" element={<Navigate to="/sobre" replace />} />
                        <Route path="/projects" element={<Navigate to="/projetos" replace />} />
                        <Route path="/varieties" element={<Navigate to="/blog" replace />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Layout>
            </BrowserRouter>
        </LangProvider>
    );
}
