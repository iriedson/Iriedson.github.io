import { githubProfile } from './github';

export const scholarUrl = 'https://scholar.google.com/citations?user=qdDCH2cAAAAJ';

export const profile = {
    name: 'Iriedson Vilar',
    fullName: 'Iriedson Souto Maior de Moraes Vilar',
    city: 'Campina Grande, PB',
    roles: {
        pt: ['Doutorando em Ciência da Computação · COPIN/UFCG', 'Pesquisador de IA · Agents4Good (UFCG e Instituto Kunumi)'],
        en: ['PhD student in Computer Science · COPIN/UFCG', 'AI Researcher · Agents4Good (UFCG and Instituto Kunumi)'],
    },
    intro: {
        pt:
            'Trabalho com processamento de linguagem natural, LLMs e IA aplicada à educação. ' +
            'Antes da pesquisa, passei por BI, desenvolvimento full-stack e nuvem.',
        en:
            'I work on natural language processing, LLMs and AI applied to education. ' +
            'Before research, I worked with BI, full-stack development and the cloud.',
    },
    email: 'iriedsonsouto@outlook.com',
    links: [
        { label: 'GitHub', href: githubProfile },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iriedson-souto-maior-de-moraes-vilar-457781209/' },
        { label: 'Lattes', href: 'https://lattes.cnpq.br/4114667072227676' },
        { label: { pt: 'Google Acadêmico', en: 'Google Scholar' }, href: scholarUrl },
    ],
};
