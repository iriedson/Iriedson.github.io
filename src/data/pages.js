import iconHome from '../assets/icons/iconhome.png';
import iconProjetos from '../assets/icons/projetos.svg';
import iconBlog from '../assets/icons/iv-white.svg';
import iconPublicacoes from '../assets/icons/publicacoes.svg';

// A ordem vale para os objetos da mesa e para as abas.
export const pages = [
    { path: '/sobre', name: { pt: 'Sobre', en: 'About' }, icon: iconHome, label: { pt: 'Sobre mim', en: 'About me' } },
    { path: '/publicacoes', name: { pt: 'Publicações', en: 'Publications' }, icon: iconPublicacoes, label: { pt: 'Publicações', en: 'Publications' } },
    { path: '/projetos', name: { pt: 'Projetos', en: 'Projects' }, icon: iconProjetos, label: { pt: 'Projetos', en: 'Projects' } },
    { path: '/blog', name: 'Blog', icon: iconBlog, label: 'Blog' },
];
